// Pre-render reusable controls for the Python site builder. Placeholders are
// substituted with escaped locale data when building the two static pages.
import { writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import {
  RiArrowRightLine, RiBookOpenLine, RiCodeSSlashLine, RiFileCopyLine,
  RiFileList2Line, RiGithubFill, RiMarkdownLine, RiGitBranchLine, RiCheckboxCircleLine, RiArrowRightCircleLine,
} from "@remixicon/react";
import { Button, ButtonLink } from "@/components/base/buttons/button";
import { ButtonGroup, ButtonGroupItem } from "@/components/base/buttons/button-group";

const controls = {
  install_button: <ButtonLink href="#install" trailingIcon={RiArrowRightLine}>{'$cta'}</ButtonLink>,
  example_button: <ButtonLink href="${example_path}project-handoff.html" variant="secondary" leadingIcon={RiBookOpenLine}>{'$demo_link'}</ButtonLink>,
  scope_switch: (
    <ButtonGroup aria-label="$nav_scopes" className="mode-switch">
      <ButtonGroupItem data-mode="session" aria-controls="sample-session" aria-pressed="true">{'$scope_session'}</ButtonGroupItem>
      <ButtonGroupItem data-mode="project" aria-controls="sample-project" aria-pressed="false">{'$scope_project'}</ButtonGroupItem>
    </ButtonGroup>
  ),
  copy_button: <Button size="small" variant="secondary" data-copy="$target" leadingIcon={RiFileCopyLine}>{'$copy'}</Button>,
  feature_icon_0: <RiGitBranchLine aria-hidden="true" />,
  feature_icon_1: <RiCheckboxCircleLine aria-hidden="true" />,
  feature_icon_2: <RiArrowRightCircleLine aria-hidden="true" />,
  file_icon: <RiFileList2Line aria-hidden="true" />,
  github_icon: <RiGithubFill aria-hidden="true" />,
  markdown_icon: <RiMarkdownLine aria-hidden="true" />,
  terminal_icon: <RiCodeSSlashLine aria-hidden="true" />,
};

const html = Object.fromEntries(Object.entries(controls).map(([key, node]) => [key, renderToStaticMarkup(node)]));
writeFileSync(new URL("./controls.json", import.meta.url), JSON.stringify(html, null, 2) + "\n");
