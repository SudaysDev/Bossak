import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../Slicer/Slicer';
import { delData, addData, editData, type IData,  } from '../Store/Store';
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"



const Table = () => {
  

  
  return(
    <>

      
    </>
  );
};


export default Table
