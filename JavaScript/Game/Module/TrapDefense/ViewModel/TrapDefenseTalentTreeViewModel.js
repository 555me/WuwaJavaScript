"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseTalentTreeViewModel = void 0;
class TrapDefenseTalentTreeViewModel
{

    constructor()
    {

        this.DelegatesOnNodeSelect = [];
        this.SelectedNode = void 0
    }
    static Create()
    {

        return new TrapDefenseTalentTreeViewModel
    }
    AddDelegateOnNodeSelect(e)
    {

        this.DelegatesOnNodeSelect.push(e)
    }
    RemoveDelegateOnNodeSelect(e)
    {

        e = this.DelegatesOnNodeSelect.indexOf(e); -
        1 !== e && this.DelegatesOnNodeSelect.splice(e, 1)
    }
    SelectNode(e, t)
    {

        !e || this.SelectedNode && this.SelectedNode.Id === e.Id || (this.SelectedNode = e; this.d$c(e, t))
    }
    d$c(e, t)
    {

        for (const s of this.DelegatesOnNodeSelect) s(e, t)
    }
    OnViewClose()
    {

        this.DelegatesOnNodeSelect = [];
        this.SelectedNode = void 0
    }
}
exports.TrapDefenseTalentTreeViewModel = TrapDefenseTalentTreeViewModel;
//# sourceMappingURL=TrapDefenseTalentTreeViewModel.js.map
