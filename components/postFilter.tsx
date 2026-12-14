"use client"
import {useState} from "react"

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import moment from "moment";
export default function ActualDate() {
const [value, setValue]=useState<any>()
  return (
   <>

<DatePicker className="size-20"
  label="from"
  value={value}
  onChange={(newValue) => setValue(newValue)}

/>
<DatePicker className="size-30"
  label="to"
  value={value}
  onChange={(newValue) => setValue(newValue)}

/>
  </>
  );
}
