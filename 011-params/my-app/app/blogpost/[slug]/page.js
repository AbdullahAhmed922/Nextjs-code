"use client";
import React, { useEffect } from 'react'
import { useParams } from 'next/navigation';
import { useRouter } from 'next/navigation';

const BlogPost = () => {
    const params = useParams();
    const router = useRouter();
    
    useEffect(() => {
      setTimeout(() => {
        router.push('/blogpost/dashboard')
      }, 2333);
    }, [router])
    
  return (
    <div>{params.slug}
    <button type='button' onClick={()=>router.push('/dashboard')}>Dashboard</button>
    </div>
  )
}

export default BlogPost