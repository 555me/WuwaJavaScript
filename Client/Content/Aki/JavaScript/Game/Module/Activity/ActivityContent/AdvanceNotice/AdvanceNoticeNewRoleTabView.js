"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdvanceNoticeNewRoleTabView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    AdvanceNoticeNewRoleDetailItem_1 = require("./AdvanceNoticeNewRoleDetailItem"),
    AdvanceNoticeTabViewBase_1 = require("./AdvanceNoticeTabViewBase");
class AdvanceNoticeNewRoleTabView extends AdvanceNoticeTabViewBase_1.AdvanceNoticeTabViewBase {
    constructor() {
        super(...arguments), this.Ept = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UITexture],
            [8, UE.UITexture],
            [9, UE.UINiagara],
            [10, UE.UINiagara]
        ]
    }
    async OnBeforeStartAsync() {
        this.Ept = new AdvanceNoticeNewRoleDetailItem_1.AdvanceNoticeNewRoleDetailItem, await this.Ept.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())
    }
    RefreshView() {
        var e = this.ViewModel.CurrentSubTabId,
            i = ConfigManager_1.ConfigManager.AdvanceNoticeConfig.GetAdvertisingTabCharacterById(e),
            t = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i.Title), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), i.GetWayTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), i.GetWayDescription), this.GetTexture(0)),
            s = this.GetTexture(7),
            a = this.GetTexture(8),
            r = this.GetUiNiagara(9),
            o = this.GetUiNiagara(10);
        1 === i.Type ? (s.SetUIActive(!1), a.SetUIActive(!1), t.SetUIActive(!0), r.SetUIActive(!1), o.SetUIActive(!1), this.ftg(i.MainBgPic, t)) : (s.SetUIActive(!0), a.SetUIActive(!0), t.SetUIActive(!0), this.ftg(i.MainPic, s), this.ftg(i.MainBgPic, t), this.ftg(i.MainPic, a), s = i.QualityId, r.SetUIActive(4 === s), o.SetUIActive(5 === s)), this.Ept.Refresh(e)
    }
    ftg(e, i) {
        StringUtils_1.StringUtils.IsBlank(e) || this.SetTextureByPath(e, i)
    }
}
exports.AdvanceNoticeNewRoleTabView = AdvanceNoticeNewRoleTabView;
//# sourceMappingURL=AdvanceNoticeNewRoleTabView.js.map