'use client'

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useSWRConfig } from 'swr';
import { useAuthStore } from '@/store/authStore';
import { useAuthHydration } from '@/hooks/useAuthHydration';
import { createGroup } from '@/services/groupService';
import { IMAGE_ACCEPT, uploadImage, validateImage } from '@/services/fileService';
import { Header } from '@/components/header/Header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowLeft, X } from 'lucide-react';

export default function CreateGroupPage() {
    const router = useRouter();
    const { mutate } = useSWRConfig();
    const userEmail = useAuthStore((state) => state.userEmail);
    const hasHydrated = useAuthHydration();

    const [groupName, setGroupName] = useState('');
    const [groupDescription, setGroupDescription] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const imageInputRef = useRef<HTMLInputElement>(null);
    const [groupImagePath, setGroupImagePath] = useState('');
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (hasHydrated && !userEmail) {
            router.replace('/');
        }
    }, [hasHydrated, userEmail, router]);

    // 사진을 바꾸거나 화면을 떠날 때 이전 미리보기가 잡고 있던 메모리를 돌려준다
    useEffect(() => {
        return () => {
            if (previewUrl) URL.revokeObjectURL(previewUrl);
        };
    }, [previewUrl]);

    if (!hasHydrated || !userEmail) return null;

    const selectImage = (file: File | null, error = '') => {
        if (!file && imageInputRef.current) imageInputRef.current.value = '';
        setImageFile(file);
        setPreviewUrl(file ? URL.createObjectURL(file) : null);
        setGroupImagePath('');
        setMessage(error ? '오류: ' + error : '');
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        const error = file && validateImage(file);
        if (error) selectImage(null, error);
        else selectImage(file);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage('');

        try {
            // 그룹 생성만 실패해서 다시 시도할 때는 이미 올린 이미지를 그대로 쓴다
            let imagePath = groupImagePath;
            if (imageFile && !imagePath) {
                imagePath = await uploadImage(imageFile);
                setGroupImagePath(imagePath);
            }
            await createGroup({
                groupName,
                groupDescription,
                groupImagePath: imagePath || undefined,
            });
            // 대시보드가 새 그룹이 들어간 목록을 다시 받게 한다
            mutate((key) => Array.isArray(key) && key[0] === '/group/my');
            router.push('/dashboard');
        } catch (err) {
            setMessage('오류: ' + (err as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
                <Button
                    variant="ghost"
                    className="mb-4 -ml-4"
                    onClick={() => router.push('/dashboard')}
                >
                    <ArrowLeft className="h-4 w-4" />
                    대시보드로 돌아가기
                </Button>

                <Card>
                    <CardHeader className="space-y-1">
                        <CardTitle className="text-2xl font-extrabold tracking-tight">그룹 만들기</CardTitle>
                        <CardDescription>
                            그룹을 알아보기 쉬운 이름과 사진을 정해 주세요.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="groupName">그룹 이름 <span className="text-destructive">*</span></Label>
                                <Input
                                    id="groupName"
                                    type="text"
                                    placeholder="그룹 이름을 입력하세요"
                                    value={groupName}
                                    onChange={(e) => setGroupName(e.target.value)}
                                    maxLength={100}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="groupDescription">그룹 설명</Label>
                                <textarea
                                    id="groupDescription"
                                    placeholder="그룹에 대한 설명을 입력하세요 (선택)"
                                    value={groupDescription}
                                    onChange={(e) => setGroupDescription(e.target.value)}
                                    maxLength={500}
                                    rows={4}
                                    className="flex w-full resize-none rounded-lg border border-input bg-background px-3.5 py-2.5 text-base outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm"
                                />
                                <p className="text-xs text-muted-foreground text-right">{groupDescription.length}/500</p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="groupImage">그룹 이미지</Label>
                                <Input
                                    ref={imageInputRef}
                                    id="groupImage"
                                    type="file"
                                    accept={IMAGE_ACCEPT}
                                    onChange={handleImageChange}
                                    disabled={isLoading}
                                />
                                <p className="text-xs text-muted-foreground">JPG, PNG, WebP · 최대 5MB (선택)</p>
                                {previewUrl && (
                                    <div className="relative rounded-md border bg-muted p-2">
                                        {/* 브라우저 안의 파일이라 next/image 최적화 대상이 아니다 */}
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={previewUrl}
                                            alt="선택한 그룹 이미지 미리보기"
                                            className="mx-auto max-h-64 max-w-full rounded object-contain"
                                            onError={() => selectImage(null, '이미지를 열 수 없습니다. 다른 파일을 선택해 주세요.')}
                                        />
                                        <Button
                                            type="button"
                                            variant="secondary"
                                            size="icon"
                                            className="absolute right-3 top-3 h-8 w-8 rounded-full"
                                            aria-label="선택한 이미지 제거"
                                            onClick={() => selectImage(null)}
                                            disabled={isLoading}
                                        >
                                            <X className="h-4 w-4" />
                                        </Button>
                                    </div>
                                )}
                            </div>

                            {message && (
                                <p className="text-sm text-destructive">{message}</p>
                            )}

                            <div className="flex gap-3">
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="flex-1"
                                    onClick={() => router.push('/dashboard')}
                                >
                                    취소
                                </Button>
                                <Button type="submit" className="flex-1" disabled={isLoading}>
                                    {isLoading ? '생성 중...' : '그룹 만들기'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
