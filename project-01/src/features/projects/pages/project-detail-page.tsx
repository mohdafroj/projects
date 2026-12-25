import { useCallback, useEffect, useMemo, useState } from "react";
import { Search, Download, ViewIcon, Edit2Icon, TrashIcon } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Field, FieldLabel } from "@/components/ui/field"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import type { Project } from "../types";
import { getProject } from "../api";
import PageContentLoader from "@/components/common/page-content-loader";
import { PageEndponts } from "@/constants/page-endpoints";

const initDetail: Project = {
  id: '',
  name: 'Not Found',
  code: '',
  description: '',
  is_active: false
}

export function ProjectDetailPage() {
  const { id: itemId } = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [itemDetail, setItemDetail] = useState<Project>(initDetail);

  const fetchDetail = useCallback(async () => {
    if (!itemId) return;
    try {
      setIsLoading(true);
      const { data } = await getProject(itemId);
      setItemDetail(data);
    } catch (e) {
      console.log("Project fetch: ", e)
    } finally {
      setIsLoading(false);
    }
  }, [itemId])

  useEffect(() => {
    fetchDetail()
    return;
  }, [])

  return (
    <>
      <PageHeader
        title={`Project: ${itemDetail.name}`}
        description={`Id: ${itemId}`}
      />
      <div className="overflow-hidden bg-white">
        <Tabs defaultValue="overview" className="w-[400px]">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
        </Tabs>
        {isLoading ? <PageContentLoader message="Fetching detail..." /> :
          <div className="overflow-x-auto">

          </div>
        }
      </div>
    </>
  );
}
