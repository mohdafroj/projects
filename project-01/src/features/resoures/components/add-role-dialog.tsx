
import { useState, type ChangeEvent, type FormEvent } from "react";
import { isAxiosError } from "axios";
import { PlusIcon, Loader2 } from "lucide-react";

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
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import { Label } from "@/components/ui/label"

import {
    Field,
    FieldDescription,
    FieldLabel,
} from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

import { createRole } from "../api";
import type { Role } from "../types";

interface AddRoleDialogProps {
    onSuccess: (role: Role) => void;
}

interface RoleForm {
    name: string;
    title: string;
    code: string;
    description: string;
    is_active: boolean;
}

const initialForm: RoleForm = {
    name: "",
    title: "",
    code: "",
    description: "",
    is_active: true,
};

import { StatusItems } from "@/constants/data";

export function AddRoleDialog({ onSuccess }: AddRoleDialogProps) {
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState<RoleForm>(initialForm);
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

            const { data } = await createRole(form);

            onSuccess(data);

            setForm(initialForm);
            setOpen(false);

        } catch (err: unknown) {
            const message = isAxiosError<{ detail?: string; message?: string }>(err)
                ? err.response?.data?.detail || err.response?.data?.message
                : undefined;
            setError(
                message ||
                "Unable to create role. Please try again."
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
                        <PlusIcon size={16} />
                        Add Role
                    </Button>
                }
            />

            <DialogContent className="bg-white sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Add New</DialogTitle>
                    <DialogDescription>
                        Enter information to create a role.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <Field>
                        <FieldLabel htmlFor="role-title">Name *</FieldLabel>
                        <Input
                            id="role-title"
                            name="title"
                            placeholder="Enter title"
                            value={form.title}
                            onChange={handleChange}
                            required
                        />
                    </Field>

                    <Field>
                        <FieldLabel htmlFor="role-name">Name *</FieldLabel>
                        <Input
                            id="role-name"
                            name="name"
                            placeholder="Enter name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    </Field>

                    <div className="flex flex-cols-2 gap-4 space-y-2">
                        <div className="flex gap-2 col-2 items-center">
                            <Label htmlFor="role-code">Role Code: *</Label>
                            <Input
                                id="role-code"
                                name="code"
                                placeholder="Enter code"
                                value={form.code}
                                className="w-30"
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="flex gap-2 col-2 items-center">
                            <Label htmlFor="role-is_active">Status: </Label>
                            <Select items={StatusItems} defaultValue={form.is_active}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent onChange={() => handleChange}>
                                    <SelectGroup>
                                        {StatusItems.map((item) => (
                                            <SelectItem key={`role-status${item.value}`} value={item.value}>
                                                {item.label}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>

                        </div>
                    </div>
                    <Field>
                        <FieldLabel htmlFor="role-description">Description</FieldLabel>
                        <Textarea onChange={() => handleChange} id="role-description" defaultValue={form.description} placeholder="Type your description here." />
                    </Field>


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
                                "Create Role"
                            )}
                        </Button>
                    </DialogFooter>

                </form>
            </DialogContent>
        </Dialog>
    );
}
