import { $ } from '@wdio/globals'
import CaseworkUrl from './caseworkUrl.js';


class SearchFieldPage extends Page {


get searchField () {
            return $('[data-testid="search-input"]')           
} 

get clearSearchBtn () {
    return $('[data-testid="search-input"] + span button');
}
// example of get property searchFieldPage.clearSearchBtn compare to this method that is called with parenthesis searchFieldPage.caseByName('Case Name')
 caseByName (name) {
    return $(`button=${name}`);
}
get noCasesMessage () {
    return $('span=You have no cases.');
}

get createCaseBtn () {
    return $('[data-testid="my-cases-create-case-empty-button"]');
}




}


export default new SearchFieldPage();