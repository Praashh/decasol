"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { api } from "~/trpc/react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import bs58 from "bs58";
import { getNonceMessage } from "~/lib/messages/nonce";
import { Input } from "~/components/ui/input";
import { Textarea } from "~/components/ui/textarea";
import { Label } from "~/components/ui/label";
import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { Wallet, Plus, X, Send, Loader2 } from "lucide-react";

const schema = z.object({
	programId: z.string().min(32, "Invalid Program ID"),
	methodName: z.string().min(1, "Enter a method name"),
	category: z.string().min(1, "Category required"),
	description: z.string().optional(),
	projectName: z.string().optional(),
	projectUrl: z.string().url().optional().or(z.literal("")),
	githubUrl: z.string().url().optional().or(z.literal("")),
	tags: z.array(z.string()).optional(),
});

type FormData = z.infer<typeof schema>;

const SubmitPage = () => {
	const router = useRouter();
	const [tags, setTags] = useState<string[]>([]);
	const [tagInput, setTagInput] = useState("");
	const [mounted, setMounted] = useState(false);
	const { connected, publicKey, signMessage } = useWallet();
	const utils = api.useUtils();

	useEffect(() => setMounted(true), []); // May be an ugly fix to SSR hydration error

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<FormData>({
		resolver: zodResolver(schema),
	});

	const submitMutation = api.methods.submit.useMutation();

	const addTag = () => {
		if (tagInput.trim() && !tags.includes(tagInput.trim())) {
			setTags([...tags, tagInput.trim()]);
		}
		setTagInput("");
	};

	const removeTag = (tag: string) => {
		setTags(tags.filter((t) => t !== tag));
	};

	const onSubmit = async (data: FormData) => {
		if (!publicKey) {
			toast.error("Wallet not connected");
			return;
		}
		if (!signMessage) {
			toast.error("Wallet does not support signing");
			return;
		}

		const toastId = toast.loading("Fetching nonce...");

		try {
			const nonce = await utils.methods.getNonce.fetch();
			toast.loading("Signing message...", { id: toastId });

			const message = new TextEncoder().encode(getNonceMessage(nonce));
			const signature = await signMessage(message);
			toast.loading("Submitting...", { id: toastId });

			submitMutation.mutate(
				{
					...data,
					tags,
					nonce,
					signature: bs58.encode(signature),
					publicKey: publicKey.toBase58(),
				},
				{
					onSuccess: (data) => {
						toast.success("Method submitted successfully!", { id: toastId });
						router.push("/browse");
					},
					onError: (error) => {
						toast.error(error.message || "Submission failed", { id: toastId });
					},
				},
			);
		} catch (error) {
			toast.error(
				error instanceof Error ? error.message : "An error occurred",
				{ id: toastId },
			);
		}
	};

	if (!mounted) {
		return (
			<div className="min-h-screen bg-background flex items-center justify-center">
				<div className="flex items-center gap-2 text-muted-foreground">
					<Loader2 className="size-5 animate-spin" />
					<span>Loading...</span>
				</div>
			</div>
		);
	}

	if (!connected) {
		return (
			<div className="min-h-screen bg-background">
				<div className="container mx-auto px-4 py-16 max-w-2xl">
					<Card className="border-border shadow-lg">
						<CardHeader className="text-center space-y-4 pb-8">
							<div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
								<Wallet className="size-8 text-primary" />
							</div>
							<CardTitle className="text-3xl font-[family-name:var(--font-cooper)]">
								Submit Contract Method
							</CardTitle>
							<CardDescription className="text-base">
								Connect your Solana wallet to submit a new method to the registry
							</CardDescription>
						</CardHeader>
						<CardContent className="flex justify-center pb-8">
							<div className="wallet-adapter-button-trigger-wrapper">
								<WalletMultiButton className="!bg-primary hover:!bg-primary/90 !text-primary-foreground !rounded-md !h-10 !px-6 !font-medium !transition-all !shadow-sm" />
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-background">
			<div className="container mx-auto px-4 py-8 max-w-3xl">
				{/* Header */}
				<div className="mb-8">
					<h1 className="text-3xl md:text-4xl font-[family-name:var(--font-cooper)] text-foreground mb-2">
						Submit Contract Method
					</h1>
					<p className="text-muted-foreground text-sm md:text-base">
						Register a new Solana program method to the decentralized registry
					</p>
				</div>

				<Card className="border-border shadow-lg">
					<CardContent className="pt-6">
						<form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
							{/* Program ID */}
							<div className="space-y-2">
								<Label htmlFor="programId" className="text-foreground">
									Program ID <span className="text-destructive">*</span>
								</Label>
								<Input
									id="programId"
									{...register("programId")}
									placeholder="Example: 9xQeWv..."
									className="font-mono"
									aria-invalid={!!errors.programId}
								/>
								{errors.programId && (
									<p className="text-destructive text-xs flex items-center gap-1">
										{errors.programId.message}
									</p>
								)}
							</div>

							{/* Method Name */}
							<div className="space-y-2">
								<Label htmlFor="methodName" className="text-foreground">
									Method Name <span className="text-destructive">*</span>
								</Label>
								<Input
									id="methodName"
									{...register("methodName")}
									placeholder="Example: create_user"
									aria-invalid={!!errors.methodName}
								/>
								{errors.methodName && (
									<p className="text-destructive text-xs flex items-center gap-1">
										{errors.methodName.message}
									</p>
								)}
							</div>

							{/* Category */}
							<div className="space-y-2">
								<Label htmlFor="category" className="text-foreground">
									Category <span className="text-destructive">*</span>
								</Label>
								<Input
									id="category"
									{...register("category")}
									placeholder="staking, governance, token, etc."
									aria-invalid={!!errors.category}
								/>
								{errors.category && (
									<p className="text-destructive text-xs flex items-center gap-1">
										{errors.category.message}
									</p>
								)}
							</div>

							{/* Description */}
							<div className="space-y-2">
								<Label htmlFor="description" className="text-foreground">
									Description <span className="text-muted-foreground text-xs">(optional)</span>
								</Label>
								<Textarea
									id="description"
									{...register("description")}
									placeholder="What does this method do?"
									rows={4}
								/>
							</div>

							{/* Project Name */}
							<div className="space-y-2">
								<Label htmlFor="projectName" className="text-foreground">
									Project Name <span className="text-muted-foreground text-xs">(optional)</span>
								</Label>
								<Input
									id="projectName"
									{...register("projectName")}
									placeholder="Your project name"
								/>
							</div>

							{/* Project URL */}
							<div className="space-y-2">
								<Label htmlFor="projectUrl" className="text-foreground">
									Project URL <span className="text-muted-foreground text-xs">(optional)</span>
								</Label>
								<Input
									id="projectUrl"
									{...register("projectUrl")}
									type="url"
									placeholder="https://yourproject.com"
								/>
							</div>

							{/* GitHub URL */}
							<div className="space-y-2">
								<Label htmlFor="githubUrl" className="text-foreground">
									GitHub URL <span className="text-muted-foreground text-xs">(optional)</span>
								</Label>
								<Input
									id="githubUrl"
									{...register("githubUrl")}
									type="url"
									placeholder="https://github.com/org/repo"
								/>
							</div>

							{/* Tags */}
							<div className="space-y-2">
								<Label htmlFor="tagInput" className="text-foreground">
									Tags <span className="text-muted-foreground text-xs">(optional)</span>
								</Label>
								<div className="flex gap-2">
									<Input
										id="tagInput"
										value={tagInput}
										onChange={(e) => setTagInput(e.target.value)}
										placeholder="stake, mint, validate..."
										onKeyDown={(e) => {
											if (e.key === 'Enter') {
												e.preventDefault();
												addTag();
											}
										}}
									/>
									<Button
										type="button"
										onClick={addTag}
										variant="secondary"
										size="icon"
										className="shrink-0"
									>
										<Plus className="size-4" />
									</Button>
								</div>
								{tags.length > 0 && (
									<div className="flex gap-2 flex-wrap mt-3">
										{tags.map((tag) => (
											<Badge
												key={tag}
												variant="secondary"
												className="cursor-pointer hover:bg-secondary/80 transition-colors pl-3 pr-2 py-1.5 gap-1.5"
												onClick={() => removeTag(tag)}
											>
												{tag}
												<X className="size-3" />
											</Badge>
										))}
									</div>
								)}
							</div>

							{/* Submit Button */}
							<Button
								type="submit"
								disabled={submitMutation.isPending}
								className="w-full h-11 text-base font-medium"
								size="lg"
							>
								{submitMutation.isPending ? (
									<>
										<Loader2 className="size-4 animate-spin" />
										Submitting...
									</>
								) : (
									<>
										<Send className="size-4" />
										Submit Method
									</>
								)}
							</Button>
						</form>
					</CardContent>
				</Card>
			</div>
		</div>
	);
};

export default SubmitPage;