import { $, $$ } from '@wdio/globals';
import CaseworkUrl from './caseworkUrl.js';

class SidebarPage extends CaseworkUrl {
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
        get dashboardLink () {
        return $('[data-testid="vert-nav-dashboard"]');
    }

    get casesLink () {
        return $('[data-testid="vert-nav-cases"]');
    }

    get clientsLink () {
        return $('[data-testid="vert-nav-clients-parties"]');
    }

    get insightsLink () {
        return $('[data-testid="vert-nav-insights"]');
    }

    get accountSettingsLink () {
        return $('[data-testid="vert-nav-account-settings"]');
    }

}

export default new SidebarPage();
