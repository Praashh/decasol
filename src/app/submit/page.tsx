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
	const { connected } = useWallet();

	useEffect(() => setMounted(true), []);	// May be an ugly fix to SSR hydration error

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<FormData>({
		resolver: zodResolver(schema),
	});

	const submitMutation = api.methods.submit.useMutation({
		onSuccess: () => {
			toast.success("Method submitted! Awaiting approval");
			router.push("/methods");
		},
		onError: (error) => {
			toast.error(error.message ?? "Submission failed ");
		},
	});

	const addTag = () => {
		if (tagInput.trim() && !tags.includes(tagInput.trim())) {
			setTags([...tags, tagInput.trim()]);
		}
		setTagInput("");
	};

	const removeTag = (tag: string) => {
		setTags(tags.filter((t) => t !== tag));
	};

	const onSubmit = (data: FormData) => {
		submitMutation.mutate({
			...data,
			tags,
		});
	};

	if (!mounted) {
		return <div className="max-w-2xl mx-auto py-10">Loading...</div>;
	}

	if (!connected) {
		return (
			<div className="max-w-2xl mx-auto py-10 space-y-8">
				<h1 className="text-3xl font-bold">Submit Contract Method</h1>
				<p>Please connect your wallet to submit a method.</p>
				<WalletMultiButton />
			</div>
		);
	}

	return (
		<div className="max-w-2xl mx-auto py-10 space-y-8">
			<h1 className="text-3xl font-bold">Submit Contract Method</h1>

			<form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
				<div>
					<label className="block text-sm font-medium">Program ID</label>
					<input
						{...register("programId")}
						className="w-full border rounded-md p-2"
						placeholder="Example: 9xQeWv..."
					/>
					{errors.programId && (
						<p className="text-red-500 text-xs">{errors.programId.message}</p>
					)}
				</div>

				<div>
					<label className="block text-sm font-medium">Method Name</label>
					<input
						{...register("methodName")}
						className="w-full border rounded-md p-2"
						placeholder="Example: create_user"
					/>
					{errors.methodName && (
						<p className="text-red-500 text-xs">{errors.methodName.message}</p>
					)}
				</div>

				<div>
					<label className="block text-sm font-medium">Category</label>
					<input
						{...register("category")}
						className="w-full border rounded-md p-2"
						placeholder="staking, governance, token, etc."
					/>
					{errors.category && (
						<p className="text-red-500 text-xs">{errors.category.message}</p>
					)}
				</div>

				<div>
					<label className="block text-sm font-medium">
						Description (optional)
					</label>
					<textarea
						{...register("description")}
						className="w-full border rounded-md p-2"
						placeholder="What does this method do?"
					/>
				</div>

				<div>
					<label className="block text-sm font-medium">
						Project Name (optional)
					</label>
					<input
						{...register("projectName")}
						className="w-full border rounded-md p-2"
						placeholder="Your project name"
					/>
				</div>

				<div>
					<label className="block text-sm font-medium">
						Project URL (optional)
					</label>
					<input
						{...register("projectUrl")}
						className="w-full border rounded-md p-2"
						placeholder="https://yourproject.com"
					/>
				</div>

				<div>
					<label className="block text-sm font-medium">
						GitHub URL (optional)
					</label>
					<input
						{...register("githubUrl")}
						className="w-full border rounded-md p-2"
						placeholder="https://github.com/org/repo"
					/>
				</div>

				<div>
					<label className="block text-sm font-medium">Tags (optional)</label>
					<div className="flex gap-2">
						<input
							value={tagInput}
							onChange={(e) => setTagInput(e.target.value)}
							className="flex-1 border rounded-md p-2"
							placeholder="stake, mint, validate..."
						/>
						<button
							type="button"
							onClick={addTag}
							className="px-3 py-2 bg-gray-200 rounded-md"
						>
							Add
						</button>
					</div>
					<div className="flex gap-2 flex-wrap mt-2">
						{tags.map((tag) => (
							<span
								key={tag}
								className="px-2 py-1 bg-blue-100 rounded-md text-sm cursor-pointer"
								onClick={() => removeTag(tag)}
							>
								{tag} ✕
							</span>
						))}
					</div>
				</div>

				<button
					type="submit"
					disabled={submitMutation.isPending}
					className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-md py-3 font-medium"
				>
					{submitMutation.isPending ? "Submitting..." : "Submit Method"}
				</button>
			</form>
		</div>
	);
};

export default SubmitPage;
