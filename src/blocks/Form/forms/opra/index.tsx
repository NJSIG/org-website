'use client';

import { SiteSettings } from '@/payload-types';
import { Alert, AlertDescription, AlertTitle } from '@/primitives/ui/alert';
import { Field, FieldGroup, FieldLabel, FieldLegend, FieldSet } from '@/primitives/ui/field';
import { useForm } from '@conform-to/react';
import { parseWithZod } from '@conform-to/zod/v4';
import { CheckCircle2Icon, CircleXIcon, InfoIcon } from 'lucide-react';
import { useActionState, useState } from 'react';
import { submitOpraRequest } from './action';
import { opraSchema } from './schema';

export const OpraForm: React.FC<SiteSettings['opra']> = ({ disableForm, disabledMessage }) => {
  const [lastResult, action, isPending] = useActionState(submitOpraRequest, undefined);
  const [isLocked, setLocked] = useState(false);

  const [form, fields] = useForm({
    lastResult,
    onValidate: ({ formData }) => parseWithZod(formData, { schema: opraSchema }),
    shouldValidate: 'onBlur',
    shouldRevalidate: 'onInput',
  });

  const underCommonLaw = fields.underCommonLaw.value ?? fields.underCommonLaw.initialValue ?? false;
  const disabled = isLocked || (disableForm ?? false);

  return (
    <form id={form.id} onSubmit={form.onSubmit} action={action} noValidate>
      {disabled && (
        <Alert variant="info">
          <InfoIcon size={16} />
          <AlertTitle>Unavailable</AlertTitle>
          <AlertDescription>
            {disabledMessage ?? 'This form is currently unavailable.'}
          </AlertDescription>
        </Alert>
      )}

      {form.errors && (
        <Alert variant="destructive">
          <CircleXIcon size={16} />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{form.errors.join(', ')}</AlertDescription>
        </Alert>
      )}

      {form.status === 'success' && (
        <Alert variant="success">
          <CheckCircle2Icon size={16} />
          <AlertTitle>Request Submitted</AlertTitle>
          <AlertDescription>Your request has been submitted.</AlertDescription>
        </Alert>
      )}

      <FieldSet>
        <FieldLegend>Requestor Information</FieldLegend>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="firstName">First Name</FieldLabel>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
};
