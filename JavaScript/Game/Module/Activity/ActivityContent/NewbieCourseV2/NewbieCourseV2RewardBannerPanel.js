"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewbieCourseV2RewardBannerPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    WeaponTrialData_1 = require("../../../Weapon/Data/WeaponTrialData"),
    ActivityNewbieCourseV2Config_1 = require("./ActivityNewbieCourseV2Config");
class NewbieCourseV2RewardBannerPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.LOe = 0, this.pq0 = () => {
            var e;
            this.LOe <= 0 || 0 !== (e = ActivityNewbieCourseV2Config_1.activityNewbieCourseV2Config
                    .GetWeaponPreviewIdsForActivity(this.LOe))
                .length && 0 !== (e = this.vq0(e))
                .length && (e = {
                    WeaponDataList: e,
                    SelectedIndex: 0,
                    WeaponObservers: this.OpenParam
                }, UiManager_1.UiManager.OpenView("WeaponPreviewView", e))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [5, this.pq0]
        ]
    }
    SetActivityId(e) {
        this.LOe = e
    }
    RefreshWeaponPreviewEntrance() {
        var e = 0 < (0 < this.LOe ? ActivityNewbieCourseV2Config_1.activityNewbieCourseV2Config
                .GetWeaponPreviewIdsForActivity(this.LOe) : [])
            .length,
            i = this.GetButton(5);
        i?.RootUIComp.SetUIActive(e), i?.RootUIComp.SetRaycastTarget(e)
    }
    vq0(e) {
        var i = ConfigManager_1.ConfigManager.GachaConfig,
            a = [];
        for (const n of e) {
            var r = i?.GetGachaTextureInfo(n),
                t = new WeaponTrialData_1.WeaponTrialData;
            r ? t.SetTrialId(r.TrialId) : t.SetTrialId(n), a.push(t)
        }
        return a
    }
}
exports.NewbieCourseV2RewardBannerPanel = NewbieCourseV2RewardBannerPanel;
//# sourceMappingURL=NewbieCourseV2RewardBannerPanel.js.map
