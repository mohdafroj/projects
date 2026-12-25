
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
    FieldLabel,
} from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

import { createProject } from "../api";
import type { CreatePayload, Project } from "../types";

interface AddDialogProps {
    onSuccess: (item: Project) => void;
}

const initialForm: CreatePayload = {
    name: "",
    code: "",
    description: "",
    is_active: true,
};

import { StatusItems } from "@/constants/data";

export function AddDialog({ onSuccess }: AddDialogProps) {
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState<CreatePayload>(initialForm);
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

            const { data } = await createProject(form);

            onSuccess(data);

            setForm(initialForm);
            setOpen(false);

        } catch (err: unknown) {
            const message = isAxiosError<{ detail?: string; message?: string }>(err)
                ? err.response?.data?.detail || err.response?.data?.message
                : undefined;
            setError(
                message ||
                "Unable to create. Please try again."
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
                        Add New
                    </Button>
                }
            />

            <DialogContent className="bg-white sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Add New</DialogTitle>
                    <DialogDescription>
                        Enter information to create a item.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit}>
                    <div className="max-h-[50vh] overflow-y-auto">

                        <Field>
                            <FieldLabel htmlFor="add-name">Name *</FieldLabel>
                            <Input
                                id="add-name"
                                name="name"
                                placeholder="Enter name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                        </Field>

                        <div className="flex flex-cols-2 gap-4 space-y-2 py-2">
                            <div className="flex gap-2 col-2 items-center">
                                <Label htmlFor="add-is_active">Status: </Label>
                                <Select items={StatusItems} defaultValue={form.is_active}>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="bg-white" onChange={() => handleChange}>
                                        <SelectGroup>
                                            {StatusItems.map((item) => (
                                                <SelectItem key={`add-status${item.value}`} value={item.value}>
                                                    {item.label}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>

                            </div>
                        </div>
                        <Field>
                            <FieldLabel htmlFor="add-description">Description</FieldLabel>
                            <Textarea className="h-32" onChange={() => handleChange} id="add-description" defaultValue={form.description} placeholder="Type your description here." />
                        </Field>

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
                                "Create"
                            )}
                        </Button>
                    </DialogFooter>

                </form>
            </DialogContent>
        </Dialog>
    );
}
