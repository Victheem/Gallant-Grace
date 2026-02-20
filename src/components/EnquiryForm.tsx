import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Send, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { submitEnquiry } from '@/services/cms';
import { useToast } from '@/hooks/use-toast';

const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().trim().email('Please enter a valid email').max(255),
  phone: z.string().trim().min(10, 'Please enter a valid phone number').max(20),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(1000),
});

type EnquiryFormData = z.infer<typeof enquirySchema>;

interface EnquiryFormProps {
  propertyId?: string;
  propertyTitle?: string;
  className?: string;
}

const EnquiryForm = ({ propertyId, propertyTitle, className }: EnquiryFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
  });

  const onSubmit = async (data: EnquiryFormData) => {
    setIsSubmitting(true);

    try {
      const success = await submitEnquiry({
        name: data.name,
        email: data.email,
        phone: data.phone,
        message: data.message,
        propertyId,
        propertyTitle,
      });

      if (success) {
        setIsSuccess(true);
        reset();
        toast({
          title: 'Enquiry Sent!',
          description: 'We will get back to you within 24 hours.',
        });

        // Reset success state after animation
        setTimeout(() => setIsSuccess(false), 3000);
      } else {
        throw new Error('Failed to submit');
      }
    } catch {
      toast({
        title: 'Error',
        description: 'Failed to send enquiry. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputVariants = {
    focus: { scale: 1.02, transition: { duration: 0.2 } },
  };

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="space-y-5">
        {propertyTitle && (
          <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
            <p className="text-sm text-muted-foreground">Enquiring about:</p>
            <p className="font-semibold text-foreground">{propertyTitle}</p>
          </div>
        )}

        <motion.div whileFocus="focus" variants={inputVariants}>
          <Label htmlFor="name" className="text-foreground font-medium">
            Full Name *
          </Label>
          <Input
            id="name"
            {...register('name')}
            placeholder="John Doe"
            className="mt-1.5 transition-all duration-300 focus:ring-2 focus:ring-primary/20"
          />
          {errors.name && (
            <p className="text-destructive text-sm mt-1">{errors.name.message}</p>
          )}
        </motion.div>

        <motion.div whileFocus="focus" variants={inputVariants}>
          <Label htmlFor="email" className="text-foreground font-medium">
            Email Address *
          </Label>
          <Input
            id="email"
            type="email"
            {...register('email')}
            placeholder="john@example.com"
            className="mt-1.5 transition-all duration-300 focus:ring-2 focus:ring-primary/20"
          />
          {errors.email && (
            <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
          )}
        </motion.div>

        <motion.div whileFocus="focus" variants={inputVariants}>
          <Label htmlFor="phone" className="text-foreground font-medium">
            Phone Number *
          </Label>
          <Input
            id="phone"
            type="tel"
            {...register('phone')}
            placeholder="+234 XXX XXX XXXX"
            className="mt-1.5 transition-all duration-300 focus:ring-2 focus:ring-primary/20"
          />
          {errors.phone && (
            <p className="text-destructive text-sm mt-1">{errors.phone.message}</p>
          )}
        </motion.div>

        <motion.div whileFocus="focus" variants={inputVariants}>
          <Label htmlFor="message" className="text-foreground font-medium">
            Message *
          </Label>
          <Textarea
            id="message"
            {...register('message')}
            placeholder="I'm interested in this property and would like to schedule a viewing..."
            rows={4}
            className="mt-1.5 resize-none transition-all duration-300 focus:ring-2 focus:ring-primary/20"
          />
          {errors.message && (
            <p className="text-destructive text-sm mt-1">{errors.message.message}</p>
          )}
        </motion.div>

        <Button
          type="submit"
          disabled={isSubmitting || isSuccess}
          className="w-full gradient-orange text-primary-foreground py-6 text-base font-semibold transition-all duration-300 hover:opacity-90 hover:scale-[1.02] disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              Sending...
            </>
          ) : isSuccess ? (
            <>
              <CheckCircle className="w-5 h-5 mr-2" />
              Sent Successfully!
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Send Enquiry
            </>
          )}
        </Button>
      </div>
    </motion.form>
  );
};

export default EnquiryForm;
