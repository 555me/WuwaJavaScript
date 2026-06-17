"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguelikeAchieveTogRoleRecordItem = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class RoguelikeAchieveTogRoleRecordItem extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.VYc = void 0;
        this.sui = void 0;
        this.PZp = e =>
        {

            this.VYc && this.sui?.(this.VYc; this.GridIndex, e)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIItem], [3, UE.UITexture]];
        this.BtnBindInfo = [[0;
this.PZp]]
    }
    Refresh(e, t, i)
    {

        this.VYc = e;
        this.AZp(e);
        this.UZp(e);
        this.EUt(t, !1)
    }
    OnStart()
    {

        this.DZp(!1);
        this.EUt(!1, !1)
    }
    OnBeforeDestroy()
    {

        this.VYc = void 0;
        this.sui = void 0
    }
    BindOnToggleStateChanged(e)
    {

        this.sui = e
    }
    OnSelected(e)
    {

        this.EUt(!0, e)
    }
    OnDeselected(e)
    {

        this.EUt(!1, e)
    }
    AZp(e)
    {

        e = e.ArchiveInfoData?.ShowIndex;
        void 0 === e || e <= 0 ? this.GetText(1)?.SetText("") : this.GetText(1)?.SetText(e.toString().padStart(2, "0"))
    }
    UZp(e)
    {

        var t, i;
        e = e.ArchiveInfoData?.RoguelikeInfo?.RoleEntry.ConfigId ?? 0;
        !(e <= 0) && (t = (i = (e = ModelManager_1.ModelManager.RoguelikeModel.GetRoguelikeRoleData(e))?.GetRoleConfig())?.RoleHeadIconCircle, e) && i && t ? (i = e.GetRoleSkinId(); this.DZp(!0); this.SetRoleSkinIcon(t; this.GetTexture(3), i)) : this.DZp(!1)
    }
    EUt(e, t)
    {

        e = e ? 1 : 0;
        this.GetExtendToggle(0)?.SetToggleStateForce(e, t)
    }
    DZp(e)
    {

        this.GetItem(2)?.SetUIActive(e);
        this.GetTexture(3)?.SetUIActive(e)
    }
}
exports.RoguelikeAchieveTogRoleRecordItem = RoguelikeAchieveTogRoleRecordItem;
//# sourceMappingURL=RoguelikeAchieveTogRoleRecordItem.js.map
