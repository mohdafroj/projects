
import { useState, type ChangeEvent, type FormEvent } from "react";
import { isAxiosError } from "axios";
import { UserPlus, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

import { createUser } from "../user-api";
import type { User } from "../user-types";

interface AddUserDialogProps {
    onSuccess: (user: User) => void;
}

interface UserForm {
    username: string;
    full_name: string;
    email: string;
    password: string;
}

const initialForm: UserForm = {
    username: "",
    full_name: "",
    email: "",
    password: "",
};

export function AddUserDialog({ onSuccess }: AddUserDialogProps) {
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState<UserForm>(initialForm);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);

            const { data } = await createUser(form);

            onSuccess(data);

            setForm(initialForm);
            setOpen(false);

        } catch (err: unknown) {
            const message = isAxiosError<{ detail?: string; message?: string }>(err)
                ? err.response?.data?.detail || err.response?.data?.message
                : undefined;
            setError(
                message ||
                "Unable to create user. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
                render={
                    <Button type="button" variant={"ghost"} className="bg-green-500 text-white rounded-md">
                        <UserPlus size={16} />
                        Add user
                    </Button>
                }
            />

            <DialogContent className="bg-white sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Add New User</DialogTitle>
                    <DialogDescription>
                        Enter user information to create a new account.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div className="space-y-2">
                        <label htmlFor="full_name" className="text-sm font-medium">Full Name *</label>
                        <Input
                            id="full_name"
                            name="full_name"
                            placeholder="Enter full name"
                            value={form.full_name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="username" className="text-sm font-medium">Username *</label>
                        <Input
                            id="username"
                            name="username"
                            placeholder="Enter username"
                            value={form.username}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium">Email Address *</label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Enter email address"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="password" className="text-sm font-medium">Password *</label>
                        <Input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Enter password"
                            value={form.password}
                            onChange={handleChange}
                            minLength={8}
                            required
                        />
                    </div>

                    {error && (
                        <p className="text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            className="bg-red-500 text-white rounded-md"
                            onClick={() => setOpen(false)}
                            disabled={loading}
                        >
                            Cancel
                        </Button>

                        <Button type="submit" disabled={loading} variant={"destructive"} className="bg-green-500 text-white rounded-md">
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin" size={16} />
                                    Creating...
                                </>
                            ) : (
                                "Create User"
                            )}
                        </Button>
                    </DialogFooter>

                </form>
            </DialogContent>
        </Dialog>
    );
}
