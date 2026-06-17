"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdvanceNoticeNewRoleTabView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    AdvanceNoticeItemView_1 = require("./AdvanceNoticeItemView"),
    AdvanceNoticeNewRoleDetailItem_1 = require("./AdvanceNoticeNewRoleDetailItem"),
    AdvanceNoticeRoleItemView_1 = require("./AdvanceNoticeRoleItemView"),
    AdvanceNoticeTabViewBase_1 = require("./AdvanceNoticeTabViewBase");
class AdvanceNoticeNewRoleTabView extends AdvanceNoticeTabViewBase_1.AdvanceNoticeTabViewBase {
    constructor() {
        super(...arguments), this.Ept = void 0, this.vYp = new Map, this.YBi = void 0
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
            [10, UE.UINiagara],
            [11, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.Ept = new AdvanceNoticeNewRoleDetailItem_1.AdvanceNoticeNewRoleDetailItem, await this.Ept
            .CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner())
    }
    RefreshView() {
        var e = this.ViewModel.CurrentSubTabId,
            i = ConfigManager_1.ConfigManager.AdvanceNoticeConfig.GetAdvertisingTabCharacterById(e),
            t = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i.Title), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(5), i.GetWayTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(6), i.GetWayDescription), this.GetTexture(0)),
            s = this.GetTexture(7),
            a = this.GetTexture(8),
            o = this.GetUiNiagara(9),
            r = this.GetUiNiagara(10);
        let c = "";
        c = 1 === i.Type ? (s.SetUIActive(!1), a.SetUIActive(!1), t.SetUIActive(!0), o.SetUIActive(!1), r
                .SetUIActive(!1), this.rDg(i.MainBgPic, t), ConfigManager_1.ConfigManager.UiResourceConfig
                ?.GetResourceConfig(i.SpinePrefabResource)
                ?.Path ?? "") : (s.SetUIActive(!0), a.SetUIActive(!0), t.SetUIActive(!0), this.rDg(i.MainPic,
                s), this.rDg(i.MainBgPic, t), this.rDg(i.MainPic, a), s = i.QualityId, o.SetUIActive(4 === s), r
                .SetUIActive(5 === s), i.WeaponPrefabPath), this.Ept.Refresh(e), StringUtils_1.StringUtils
            .IsBlank(c) || this.i4i(e, i.Type, c)
    }
    rDg(e, i) {
        StringUtils_1.StringUtils.IsBlank(e) || this.SetTextureByPath(e, i)
    }
    async i4i(e, i, t) {
        this.YBi?.Hide();
        let s = this.vYp.get(e);
        if (s) s.Show();
        else {
            switch (i) {
                case 1:
                    s = new AdvanceNoticeRoleItemView_1.AdvanceNoticeRoleItemView;
                    break;
                case 2:
                    s = new AdvanceNoticeItemView_1.AdvanceNoticeItemView
            }
            await s?.CreateThenShowByPathAsync(t, this.GetItem(11)), this.vYp.set(e, s)
        }
        this.YBi = s
    }
}
exports.AdvanceNoticeNewRoleTabView = AdvanceNoticeNewRoleTabView;
//# sourceMappingURL=AdvanceNoticeNewRoleTabView.js.map
