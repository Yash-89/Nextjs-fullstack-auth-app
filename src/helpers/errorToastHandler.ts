import { toast } from "react-hot-toast";

export default function errorToastHandler(error: any) {
    const msg = error.response?.data?.error;
    if (msg && msg.length <= 50 && error.status !== 500)
        toast.error(msg);
    else
        toast.error(error.message || "Something went wrong...");
}