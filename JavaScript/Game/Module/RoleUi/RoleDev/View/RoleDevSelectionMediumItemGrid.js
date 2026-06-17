"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevSelectionMediumItemGrid = void 0;
const LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class RoleDevSelectionMediumItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{

    constructor()
    {

        super(...arguments);
        this.dFe = 0
    }
    OnRefresh(e, t, i)
    {

        var o;
        this.dFe = e.Id;
        0 === e.TypeTag ? (o = {

            Type: 5,
            Data: e,
            BottomText: e.Name
        }; this.Apply(o)) : (o = {

            Type: 2,
            Data: e,
            ItemConfigId: e.Id,
            SkinId: e.SkinId,
            BottomText: e.Name,
            IsInTeam: !1,
            ElementId: e.ElementId,
            IsTrialRoleVisible: e.IsTrial
        }; this.Apply(o));
        this.SetSelected(t)
    }
    OnSelected(e)
    {

        this.SetSelected(!0)
    }
    OnDeselected(e)
    {

        this.SetSelected(!1, !0)
    }
    GetKey()
    {

        return this.dFe
    }
}
exports.RoleDevSelectionMediumItemGrid = RoleDevSelectionMediumItemGrid;
//# sourceMappingURL=RoleDevSelectionMediumItemGrid.js.map
