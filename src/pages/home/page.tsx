'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { formatMT, Platform } from '@/utils/formatter';
import { Check, Copy } from 'lucide-react';

export default function Page() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [platform, setPlatform] = useState<Platform>('mt4');
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    setOutput(formatMT(input, platform));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 5000);
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>MT Order Formatter</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Source */}
        <div className="flex flex-col gap-2">
          <Label>Source</Label>
          <Textarea
            rows={6}
            className="h-50"
            placeholder="1026887&#10;1026888&#10;1026890"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        <div className="flex gap-2">
          {/* Action */}
          <Button onClick={handleGenerate} className="w-[80%]">
            Generate
          </Button>
          {/* Platform Select */}
          <Select
            value={platform}
            onValueChange={(v) => setPlatform(v as Platform)}
          >
            <SelectTrigger className="w-[20%]">
              <SelectValue placeholder="Select platform" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mt4">MT4</SelectItem>
              <SelectItem value="mt5">MT5</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Output */}
        <div className="flex flex-col gap-2 relative">
          <Label>Result</Label>
          <Textarea rows={4} readOnly value={output} className="pr-10" />
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-8 right-2 h-8 w-8"
            onClick={handleCopy}
          >
            {copied ? (
              <Check className="h-4 w-4 text-green-600" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
