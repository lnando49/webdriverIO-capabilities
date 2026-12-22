import { $, $$ } from '@wdio/globals'
import CaseworkUrl from './caseworkUrl.js';

class DottedOptionPage extends CaseworkUrl {

get templatesLink () {
    return $('[data-testid=vert-nav-templates]')
}
get clickThreeDotBtn () {
    return $$('button[aria-label="More items"]')[0];
}

get copyBtn () {
    return $('[data-testid=custom-data-table-context-menu-item-Copy]')
}

get editBtn () {
    return $('[data-testid=custom-data-table-context-menu-item-Edit]')
}

get deleteBtn () {
    return $('[data-testid=custom-data-table-context-menu-item-Delete]')
}
//  $$ sign will return the first element on templates page

get firstRowName () {
    return $$('[role="gridcell"]')[0];
}

get noBtn () {
    return $('[data-testid=confirmation-dialog-cancel-button]');
}
// pop up confirmation dialog that appears for copy case
get confirmCopyTitle () {
    return $('div=Confirm Copy');
}

    get confirmDeleteTitle () {
        return $('div=Confirm Delete');
    }
}


export default new DottedOptionPage();