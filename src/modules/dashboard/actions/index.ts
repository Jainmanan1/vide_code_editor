"use server";

import { db } from "@/lib/db";
import { currentUser } from "@/modules/auth/actions";
import { revalidatePath } from "next/cache";
import { Templates } from "@prisma/client";

export const getAllPlaygroundData = async () => {
  const user = await currentUser();
  if (!user?.id) return [];
  try {
    const playground = await db.playground.findMany({
      where: {
        userId: user?.id,
      },
      include: {
        user: true,
        starmark: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return playground;
  } catch (error) {
    console.error("FETCH ERROR", error);

    return [];
  }
};

export const createPlayground = async (data: {
  title: string;
  template: Templates;
  description?: string;
}) => {
  const user = await currentUser();
  if (!user?.id) return { success: false, error: "Unauthorized" };

  try {
    const playground = await db.playground.create({
      data: {
        ...data,
        userId: user.id,
      },
    });
    revalidatePath("/dashboard");
    return { success: true, data: playground };
  } catch (error) {
    console.error("Create Error:", error);
     return { success: false, error: "Failed to create project" };
  }
 
};

export const deletePlayground = async (id: string) => {
  const user = await currentUser();
  if (!user?.id) return { success: false, error: "Unauthorized" };
  try {
    const project = await db.playground.findUnique({
      where: {
        id: id,
      },
    });
    if (!project || project.userId !== user.id) {
      return { success: false, error: "unauthorized" };
    }
   const result= await db.playground.deleteMany({
      where: { id,userId: user.id },
    });
    if(result.count===0){
      return { success: false, error: "Failed to delete project" };
    }
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to delete project" };
  }
};

export const editPlayground = async (
  id: string,
  data: {
    title: string;
    description: string;
  },
) => {
  const user = await currentUser();
  if (!user?.id) return { success: false, error: "Unauthorized" };
  try {
    const project = await db.playground.findUnique({
      where: {
        id: id,
      },
    });
    if (!project || project.userId !== user.id) {
      return { success: false, error: "unauthorized" };
    }
    const updatedProject = await db.playground.updateMany({
      where: { id, userId: user.id },
      data: data,
    });
    revalidatePath("/dashboard");
    return { success: true, data: updatedProject };
  } catch (error) {
    console.error("Edit Error:", error);
    return { success: false, error: "Failed to update project" };
  }
};

export const duplicatePlayground = async (id: string) => {
  try {
    const user = await currentUser();
    if (!user?.id) {
      return { success: false, error: "unauthorized" };
    }
    const original = await db.playground.findUnique({
      where: {
        id,
      },
      //todo: add template File
    });
    if (!original || original.userId !== user.id) {
      return { success: false, error: "unauthorized" };
    }
    const duplicate = await db.playground.create({
      data: {
        title: `${original.title} (Copy)`,
        description: original.description,
        template: original.template,
        userId: user.id,
        //todo: add template File
      },
    });
    revalidatePath("/dashboard");
    return { success: true, data: duplicate };
  } catch (error) {
    console.error(error);
    return { success: false, error: "unable to duplicate  Please try again" };
  }
};
export const toggleStarMarked = async (
  playgroundId: string,
  isChecked: boolean,
) => {
  
  const user = await currentUser();
  const userId = user?.id;

  if (!userId) return { success: false, error: "Unauthorized" };
  try {
    const project = await db.playground.findUnique({
      where:{
        id: playgroundId,
        
      }
      
    })
   if (!project || project.userId !== userId) {
     return { success: false, error: "Unauthorized" };
   }
    if (isChecked) {
      await db.starMark.upsert({
        where: {
          playgroundId_userId: {
            playgroundId,
            userId,
          },
        },
        update: { isMarked: true },
        create: {
          userId,
          playgroundId,
          isMarked: true,
        },
      });
    } else {
      await db.starMark.delete({
        where: {
         playgroundId_userId:{playgroundId,userId}
         
        },
      });
    }
    revalidatePath("/dashboard");
    return { success: true, isMarked: isChecked };
  } catch (error) {
    console.error("Toggle Star Error:", error);
    return { success: false, error: "Failed to toggle favorite status" };
  }
};
