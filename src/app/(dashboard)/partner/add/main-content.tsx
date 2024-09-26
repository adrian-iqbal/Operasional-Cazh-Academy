import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import SectionHeader from '@/components/core/section-header';
import AddPartnerForm from './add-partner-form';

export default async function MainContent() {
  return (
    <>
      <SectionHeader title={'Add Partner'} withSearch={false} />

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Add Partner Form</CardTitle>
          <CardDescription>
            Please fill up this form to add a partner
          </CardDescription>
        </CardHeader>

        <CardContent>
          <AddPartnerForm />
        </CardContent>
      </Card>
    </>
  );
}
