'use client';

import { SiteSettings } from '@/payload-types';
import { Alert, AlertDescription, AlertTitle } from '@/primitives/ui/alert';
import { Checkbox } from '@/primitives/ui/checkbox';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/primitives/ui/field';
import { Input } from '@/primitives/ui/input';
import { RadioGroup, RadioGroupItem } from '@/primitives/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/primitives/ui/select';
import { Textarea } from '@/primitives/ui/textarea';
import { useForm } from '@conform-to/react';
import { parseWithZod } from '@conform-to/zod/v4';
import { CheckCircle2Icon, CircleXIcon, InfoIcon } from 'lucide-react';
import { useActionState, useState } from 'react';
import { submitOpraRequest } from './action';
import { opraSchema } from './schema';

const STATES = [
  { label: 'Alabama', value: 'AL' },
  { label: 'Alaska', value: 'AK' },
  { label: 'American Samoa', value: 'AS' },
  { label: 'Arizona', value: 'AZ' },
  { label: 'Arkansas', value: 'AR' },
  { label: 'California', value: 'CA' },
  { label: 'Colorado', value: 'CO' },
  { label: 'Connecticut', value: 'CT' },
  { label: 'Delaware', value: 'DE' },
  { label: 'District of Columbia', value: 'DC' },
  { label: 'Florida', value: 'FL' },
  { label: 'Georgia', value: 'GA' },
  { label: 'Guam', value: 'GU' },
  { label: 'Hawaii', value: 'HI' },
  { label: 'Idaho', value: 'ID' },
  { label: 'Illinois', value: 'IL' },
  { label: 'Indiana', value: 'IN' },
  { label: 'Iowa', value: 'IA' },
  { label: 'Kansas', value: 'KS' },
  { label: 'Kentucky', value: 'KY' },
  { label: 'Louisiana', value: 'LA' },
  { label: 'Maine', value: 'ME' },
  { label: 'Maryland', value: 'MD' },
  { label: 'Massachusetts', value: 'MA' },
  { label: 'Michigan', value: 'MI' },
  { label: 'Minnesota', value: 'MN' },
  { label: 'Mississippi', value: 'MS' },
  { label: 'Missouri', value: 'MO' },
  { label: 'Montana', value: 'MT' },
  { label: 'Nebraska', value: 'NE' },
  { label: 'Nevada', value: 'NV' },
  { label: 'New Hampshire', value: 'NH' },
  { label: 'New Jersey', value: 'NJ' },
  { label: 'New Mexico', value: 'NM' },
  { label: 'New York', value: 'NY' },
  { label: 'North Carolina', value: 'NC' },
  { label: 'North Dakota', value: 'ND' },
  { label: 'Northern Mariana Islands', value: 'MP' },
  { label: 'Ohio', value: 'OH' },
  { label: 'Oklahoma', value: 'OK' },
  { label: 'Oregon', value: 'OR' },
  { label: 'Pennsylvania', value: 'PA' },
  { label: 'Puerto Rico', value: 'PR' },
  { label: 'Rhode Island', value: 'RI' },
  { label: 'South Carolina', value: 'SC' },
  { label: 'South Dakota', value: 'SD' },
  { label: 'Tennessee', value: 'TN' },
  { label: 'Texas', value: 'TX' },
  { label: 'US Virgin Islands', value: 'VI' },
  { label: 'Utah', value: 'UT' },
  { label: 'Vermont', value: 'VT' },
  { label: 'Virginia', value: 'VA' },
  { label: 'Washington', value: 'WA' },
  { label: 'West Virginia', value: 'WV' },
  { label: 'Wisconsin', value: 'WI' },
  { label: 'Wyoming', value: 'WY' },
];

const DELIVERY = [
  { label: 'Email', value: 'email' },
  { label: 'Fax', value: 'fax' },
  { label: 'US Mail', value: 'us-mail' },
  { label: 'Pick-up', value: 'pick-up' },
  { label: 'On-site', value: 'on-site' },
];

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
    <form id={form.id} onSubmit={form.onSubmit} action={action} noValidate className="py-4">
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

      <FieldSet className="mb-8">
        <FieldLegend>Requestor Information:</FieldLegend>
        <FieldGroup className="md:flex-row">
          <Field>
            <FieldLabel htmlFor="firstName">First Name</FieldLabel>
            <Input id="firstName" type="text" />
          </Field>
          <Field className="md:w-1/3">
            <FieldLabel htmlFor="middleInitial">Middle Initial</FieldLabel>
            <Input id="middleInitial" type="text" />
          </Field>
          <Field>
            <FieldLabel htmlFor="lastName">Last Name</FieldLabel>
            <Input id="lastName" type="text" />
          </Field>
        </FieldGroup>
        <Field>
          <FieldLabel htmlFor="email">Email Address</FieldLabel>
          <Input id="email" type="email" />
        </Field>
        <Field>
          <FieldLabel htmlFor="streetAddress">Street Address</FieldLabel>
          <Input id="streetAddress" type="text" />
        </Field>
        <FieldGroup className="md:flex-row">
          <Field>
            <FieldLabel htmlFor="city">City</FieldLabel>
            <Input id="city" type="text" />
          </Field>
          <Field className="md:w-1/3">
            <FieldLabel htmlFor="state">State</FieldLabel>
            <Select items={STATES}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {STATES.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field className="md:w-1/3">
            <FieldLabel htmlFor="zipCode">ZIP Code</FieldLabel>
            <Input id="zipCode" type="text" />
          </Field>
        </FieldGroup>
        <FieldGroup className="md:flex-row">
          <Field>
            <FieldLabel htmlFor="phone">Phone</FieldLabel>
            <Input id="phone" type="text" />
          </Field>
          <Field>
            <FieldLabel htmlFor="fax">Fax</FieldLabel>
            <Input id="fax" type="text" />
          </Field>
        </FieldGroup>
      </FieldSet>
      <FieldSet className="mb-8">
        <FieldLegend>Under penalty of N.J.S.A. 2C:28-3, I certify that:</FieldLegend>
        <FieldSet>
          <FieldLegend variant="label">
            Have you ever been convicted of an indictable offense under the laws of New Jersey, any
            other state, or the United States?
          </FieldLegend>
          <RadioGroup>
            <Field orientation="horizontal">
              <RadioGroupItem value="yes" id="wasConvictedYes" />
              <FieldLabel htmlFor="wasConvictedYes">Yes</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <RadioGroupItem value="no" id="wasConvictedNo" />
              <FieldLabel htmlFor="wasConvictedNo">No</FieldLabel>
            </Field>
          </RadioGroup>
        </FieldSet>
        <FieldSet>
          <FieldLegend variant="label">
            Will you or another person use the requested government records for a commercial
            purpose?
          </FieldLegend>
          <RadioGroup>
            <Field orientation="horizontal">
              <RadioGroupItem value="yes" id="forCommercialUseYes" />
              <FieldLabel htmlFor="forCommercialUseYes">Yes</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <RadioGroupItem value="no" id="forCommercialUseNo" />
              <FieldLabel htmlFor="forCommercialUseNo">No</FieldLabel>
            </Field>
          </RadioGroup>
        </FieldSet>
        <FieldSet>
          <FieldLegend variant="label">
            Are you seeking these records in connection with a legal proceeding?
          </FieldLegend>
          <RadioGroup>
            <Field orientation="horizontal">
              <RadioGroupItem value="yes" id="forLegalProceedingYes" />
              <FieldLabel htmlFor="forLegalProceedingYes">Yes</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <RadioGroupItem value="no" id="forLegalProceedingNo" />
              <FieldLabel htmlFor="forLegalProceedingNo">No</FieldLabel>
            </Field>
          </RadioGroup>
        </FieldSet>
      </FieldSet>
      <FieldSet className="mb-8">
        <FieldLegend>Record Request Information:</FieldLegend>
        <FieldDescription>
          Please be as specific as possible in describing the records being requested. Also, please
          note that your preferred method of delivery will only be accommodated if the custodian has
          the technological means and the integrity of the records will not be jeopardized by such
          method of delivery.
        </FieldDescription>
        <FieldDescription className="font-bold italic">
          Note: If you confirmed above that the records sought are in connection with a legal
          proceeding, identification of that proceeding is required below.
        </FieldDescription>
        <Field>
          <FieldLabel htmlFor="preferredDeliveryMethod">Preferred Delivery Method</FieldLabel>
          <Select items={DELIVERY}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {DELIVERY.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel htmlFor="description">Request Details</FieldLabel>
          <Textarea
            id="description"
            className="field-sizing-content max-h-[30lh] min-h-[10lh] resize-none overflow-y-auto"
          />
        </Field>
      </FieldSet>
      <FieldSet className="mb-8">
        <FieldLegend>Request for Records Under the Common Law:</FieldLegend>
        <FieldDescription>
          If, in addition to requesting records under OPRA, you are also requesting the government
          records under the common law, please check the box below.
        </FieldDescription>
        <FieldDescription className="italic">
          A public record under the common law is one required by law to be kept, or necessary to be
          kept in the discharge of a duty imposed by law, or directed by law to serve as a memorial
          and evidence of something written, said, or done, or a written memorial made by a public
          officer authorized to perform that function, or a writing filed in a public office. The
          elements essential to constitute a public record are that it be a written memorial, that
          it be made by a public officer, and that the officer be authorized by law to make it.
        </FieldDescription>
        <Field orientation="horizontal">
          <Checkbox id="underCommonLaw" />
          <FieldLabel htmlFor="underCommonLaw">
            Yes, I am also requesting the documents under common law.
          </FieldLabel>
        </Field>
        <FieldDescription>
          If the information requested is a &ldquo;public record&rdquo; under common law and the
          requestor has a legally recognized interest in the subject matter contained in the
          material, then the material must be disclosed if the individual&apos;s right of access
          outweighs the State&apos;s interest in preventing disclosure.
        </FieldDescription>
        <Field>
          <FieldLabel htmlFor="commonLawInterest">Common Law Interest</FieldLabel>
          <FieldDescription>
            Please set forth your interest in the subject matter contained in the requested
            material.
          </FieldDescription>
          <Textarea
            id="commonLawInterest"
            className="field-sizing-content max-h-[30lh] min-h-[10lh] resize-none overflow-y-auto"
          />
        </Field>
        <FieldDescription className="font-bold italic">
          Note that any challenge to a denial of a request for records under the common law cannot
          be made to the Government Records Council, as the Government Records Council only has
          jurisdiction to adjudicate challenges to denials of OPRA requests. A challenge to the
          denial of access under the common law can be made by filing an action in Superior Court.
        </FieldDescription>
      </FieldSet>
      <FieldSet className="mb-8">
        <FieldLegend>Electronic Signature</FieldLegend>
        <Field orientation="horizontal">
          <Checkbox id="readRightsAndPayment" />
          <FieldLabel htmlFor="readRightsAndPayment">
            I have read my rights concerning government records and the posted payment and deposit
            information.
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="eSignConsent" />
          <FieldLabel htmlFor="eSignConsent">
            I consent to providing an electronic signature for this request and acknowledge that my
            electronic signature is binding.
          </FieldLabel>
        </Field>
        <Field>
          <FieldLabel htmlFor="eSignName">E-Signature</FieldLabel>
          <FieldDescription>Enter your full name as your e-signature.</FieldDescription>
          <Input id="eSignName" type="text" />
        </Field>
      </FieldSet>
    </form>
  );
};
