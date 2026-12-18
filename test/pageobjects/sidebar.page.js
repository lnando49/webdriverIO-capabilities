import { $, $$ } from '@wdio/globals';
import Page from './page.js';

class SidebarPage extends Page {
    get collapseSidebarBtn () {
        return $('[data-testid="vert-nav-collapse-button"]');
    }

    get recentCasesMenuBtn () {
        return $('[data-testid="vert-nav-recent-cases"]');
    }

    get firstCaseInRecentCases () {
        return $$('[data-testid^="vert-nav-recent-case-"]');
    }

    get templatesLink () {
        return $('[data-testid="vert-nav-templates"]');
    }
}

export default new SidebarPage();
