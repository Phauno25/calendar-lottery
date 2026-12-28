import Link from "next/link"
import {
  BabyIcon,
  CalendarRangeIcon,
  ImageIcon,
  ImagesIcon,
  LockKeyholeIcon,
  ShieldCheckIcon,
  UserXIcon,
} from "lucide-react"

import { clearAdminSessionAction } from "@/app/actions"
import { auth } from "@/auth"
import { AdminLoginForm } from "@/components/admin-login-form"
import { BirthSettingsForm } from "@/components/birth-settings-form"
import { CalendarSettingsForm } from "@/components/calendar-settings-form"
import { PersonAvatar } from "@/components/person-avatar"
import { PredictionAdminForm } from "@/components/prediction-admin-form"
import { SiteImagesForm } from "@/components/site-images-form"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { messages } from "@/i18n/es"
import {
  getAdminConfigurationError,
  isAdminEmail,
} from "@/lib/admin-auth"
import { getBirthSettings } from "@/lib/birth-settings"
import { getCalendarSettings } from "@/lib/calendar-settings"
import { formatPredictionDate } from "@/lib/constants"
import { listPredictions, type Prediction } from "@/lib/predictions"
import {
  FINAL_ILLUSTRATION_SLOT,
  HERO_IMAGE_SLOTS,
  POLAROID_IMAGE_SLOTS,
  type SiteImageSetting,
  type SiteImageSlot,
} from "@/lib/site-image-config"
import { getSiteImages } from "@/lib/site-images"

function pickImages(
  images: SiteImageSetting[],
  slots: readonly SiteImageSlot[]
) {
  return images.filter((image) => slots.includes(image.slot))
}

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export default async function AdminPage() {
  const configurationError = getAdminConfigurationError()
  const configured = configurationError === null
  const session = configured ? await auth() : null
  const authenticated = isAdminEmail(session?.user?.email)
  const predictions: Prediction[] = authenticated ? listPredictions() : []
  const siteImages = authenticated ? getSiteImages() : []
  const settings = getCalendarSettings()
  const birthSettings = getBirthSettings()

  const configurationDescription =
    configurationError === "too_many"
      ? messages.admin.page.tooManyAdminsDescription
      : configurationError === "invalid"
        ? messages.admin.page.invalidAdminsDescription
        : messages.admin.page.missingAdminsDescription

  return (
    <div className="app-shell">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-3 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <Card className="bg-transparent shadow-none">
          <CardHeader className="gap-3 p-0 sm:p-0">
            <CardAction>
              <Badge variant="secondary">
                {messages.admin.page.badge}
              </Badge>
            </CardAction>
            <CardTitle className="font-serif text-4xl font-semibold tracking-[-0.025em] sm:text-5xl">
              {messages.admin.page.title}
            </CardTitle>
            <CardDescription className="max-w-[68ch] text-base leading-relaxed">
              {messages.admin.page.description}
            </CardDescription>
          </CardHeader>
          <CardFooter className="mt-2 flex-col items-start justify-between gap-3 rounded-xl bg-muted/35 sm:flex-row sm:items-center">
            <span className="text-sm text-muted-foreground">
              {messages.admin.page.accessHint}
            </span>
            <Link href="/" className={buttonVariants({ variant: "outline" })}>
              {messages.admin.page.homeAction}
            </Link>
          </CardFooter>
        </Card>

        {!configured ? (
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-3xl font-semibold">
                {messages.admin.page.missingAdminsTitle}
              </CardTitle>
              <CardDescription>{configurationDescription}</CardDescription>
            </CardHeader>
            <CardContent>
              <Alert variant="destructive">
                <LockKeyholeIcon />
                <AlertTitle>
                  {messages.admin.page.configureEnvironmentTitle}
                </AlertTitle>
                <AlertDescription>
                  {messages.admin.page.configureEnvironmentDescription}
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        ) : !session ? (
          <Card className="mx-auto w-full max-w-xl">
            <CardHeader>
              <CardTitle className="font-serif text-3xl font-semibold">
                {messages.admin.page.loginTitle}
              </CardTitle>
              <CardDescription>
                {messages.admin.page.loginDescription}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AdminLoginForm />
            </CardContent>
          </Card>
        ) : !authenticated ? (
          <Card className="mx-auto w-full max-w-xl">
            <CardHeader>
              <CardTitle className="font-serif text-3xl font-semibold">
                {messages.admin.page.accessDeniedTitle}
              </CardTitle>
              <CardDescription>
                {messages.admin.page.accessDeniedDescription(
                  session.user?.email ?? ""
                )}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <Alert variant="destructive">
                <UserXIcon />
                <AlertTitle>{messages.admin.page.notAdministratorTitle}</AlertTitle>
                <AlertDescription>
                  {messages.admin.page.notAdministratorDescription}
                </AlertDescription>
              </Alert>
              <form action={clearAdminSessionAction}>
                <Button type="submit" variant="outline" className="w-full">
                  {messages.admin.page.logoutAction}
                </Button>
              </form>
            </CardContent>
          </Card>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-serif text-3xl font-semibold">
                    <CalendarRangeIcon aria-hidden />
                    {messages.admin.page.settingsTitle}
                  </CardTitle>
                  <CardDescription>
                    {messages.admin.page.settingsDescription}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <CalendarSettingsForm
                    key={settings.updatedAt}
                    startDate={settings.startDate}
                    endDate={settings.endDate}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-3xl font-semibold">
                    {messages.admin.page.statusTitle}
                  </CardTitle>
                  <CardDescription>
                    {messages.admin.page.statusDescription}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <div className="bg-secondary/65 px-4 py-4">
                    <p className="text-sm text-muted-foreground">
                      {messages.admin.page.betsLabel}
                    </p>
                    <p className="text-3xl font-semibold text-foreground">
                      {predictions.length}
                    </p>
                  </div>
                  <Alert>
                    <ShieldCheckIcon />
                    <AlertTitle>{messages.admin.page.validSessionTitle}</AlertTitle>
                    <AlertDescription>
                      {messages.admin.page.validSessionDescription(
                        session.user?.email ?? ""
                      )}
                    </AlertDescription>
                  </Alert>
                  <form action={clearAdminSessionAction}>
                    <Button type="submit" variant="outline" className="w-full">
                      {messages.admin.page.logoutAction}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-serif text-3xl font-semibold">
                  <BabyIcon aria-hidden />
                  {messages.admin.page.birthSettingsTitle}
                </CardTitle>
                <CardDescription>
                  {messages.admin.page.birthSettingsDescription}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-8">
                <BirthSettingsForm
                  key={birthSettings.updatedAt}
                  birthDate={birthSettings.birthDate}
                  winnerScreenActive={birthSettings.winnerScreenActive}
                />
                <Separator />
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <h3 className="flex items-center gap-2 font-serif text-2xl font-semibold">
                      <ImageIcon aria-hidden />
                      {messages.admin.page.illustrationTitle}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {messages.admin.page.illustrationDescription}
                    </p>
                  </div>
                  <SiteImagesForm
                    groups={[
                      {
                        legend: messages.admin.illustrationForm.group,
                        images: pickImages(siteImages, [FINAL_ILLUSTRATION_SLOT]),
                      },
                    ]}
                    labels={messages.admin.illustrationForm}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-serif text-3xl font-semibold">
                  <ImagesIcon aria-hidden />
                  {messages.admin.page.imagesTitle}
                </CardTitle>
                <CardDescription>
                  {messages.admin.page.imagesDescription}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SiteImagesForm
                  groups={[
                    {
                      legend: messages.admin.imageForm.heroGroup,
                      images: pickImages(siteImages, HERO_IMAGE_SLOTS),
                    },
                    {
                      legend: messages.admin.imageForm.polaroidGroup,
                      images: pickImages(siteImages, POLAROID_IMAGE_SLOTS),
                    },
                  ]}
                  labels={{
                    errorTitle: messages.admin.imageForm.errorTitle,
                    successTitle: messages.admin.imageForm.successTitle,
                    saveAction: messages.admin.imageForm.saveAction,
                    savingAction: messages.admin.imageForm.savingAction,
                  }}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-3xl font-semibold">
                  {messages.admin.page.editTitle}
                </CardTitle>
                <CardDescription>
                  {messages.admin.page.editDescription}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {predictions.length ? (
                  <div className="grid gap-px overflow-hidden rounded-xl bg-border/55 lg:grid-cols-2">
                    {predictions.map((prediction) => (
                      <div
                        key={prediction.id}
                        className="bg-paper p-4 sm:p-5"
                      >
                        <div className="flex flex-wrap items-center gap-3">
                          <PersonAvatar
                            name={prediction.name}
                            src={prediction.avatarSrc}
                            size="lg"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-medium">
                              {prediction.name}
                            </p>
                            <p className="truncate text-sm text-muted-foreground">
                              {prediction.email}
                            </p>
                          </div>
                          <Badge variant="secondary">
                            {formatPredictionDate(prediction.predictionDate)}
                          </Badge>
                        </div>
                        <div className="mt-4">
                          <PredictionAdminForm
                            betId={prediction.id}
                            currentName={prediction.name}
                            currentEmail={prediction.email}
                            currentPredictionDate={prediction.predictionDate}
                            currentSrc={prediction.avatarSrc}
                            minDate={settings.startDate}
                            maxDate={settings.endDate}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <Empty className="bg-muted/25">
                    <EmptyHeader>
                      <EmptyMedia variant="icon">
                        <ShieldCheckIcon />
                      </EmptyMedia>
                      <EmptyTitle>{messages.admin.page.emptyTitle}</EmptyTitle>
                      <EmptyDescription>
                        {messages.admin.page.emptyDescription}
                      </EmptyDescription>
                    </EmptyHeader>
                  </Empty>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
