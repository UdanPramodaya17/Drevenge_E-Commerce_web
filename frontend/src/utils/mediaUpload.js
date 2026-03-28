import { createClient } from '@supabase/supabase-js';
import React from 'react';

const key = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml6dnVkbGlwcGJ4YXhsYnpwaWN1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5NzU1ODEsImV4cCI6MjA3NzU1MTU4MX0.vfvaafxZYF8KIxYkzRBVCyEYrkUmfsj9AcIVlLAE4Xk`;
const url = "https://izvudlippbxaxlbzpicu.supabase.co";

const supabase = createClient(url, key);

function mediaUpload(file) {
  return new Promise((resolve, reject) => {
    if (file == null) {
      reject("File not added");
      
    }

    let fileName = file.name;
    const extension = fileName.split(".")[fileName.split(".").length - 1];

    const timestamp = new Date().getTime();
    fileName = timestamp +file.name+ "." + extension;

    supabase.storage
      .from("images")
      .upload(fileName, file, {
        cacheControl: "3600",
        upsert: false, 
      })
      .then(() => {
        const publicUrl =
          supabase.storage.from("images").getPublicUrl(fileName).data.publicUrl;
        resolve(publicUrl);
      })
      .catch((err) => {
        reject(err);
      });
  });
}

export default mediaUpload;
