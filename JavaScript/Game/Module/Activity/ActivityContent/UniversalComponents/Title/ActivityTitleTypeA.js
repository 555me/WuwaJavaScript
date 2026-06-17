"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityTitleTypeA = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class ActivityTitleTypeA extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.Kwm = 0, this.Xwm = 0, this.kqe = () => {
            UiManager_1.UiManager.OpenView("ActivityTagInfoHelpView", [this.Kwm, this.Xwm])
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UISprite],
            [5, UE.UIExtendToggle],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UISprite],
            [11, UE.UIText],
            [12, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.kqe]
        ]
    }
    OnStart() {
        this.SetSubTitleVisible(!1), this.GetExtendToggle(5)
            .RootUIComp.SetUIActive(!1)
    }
    SetActivityBaseData(t) {
        t && (this.CNe = t, this.pwm())
    }
    pwm() {
        var t, i, e;
        this.CNe && ((t = this.CNe.LocalConfig) && (i = 1 <= t.ShowActTypeIds.length, e = 2 <= t.ShowActTypeIds
                .length, i) ? (this.GetExtendToggle(5)
                .RootUIComp.SetUIActive(!0), this.GetItem(6)
                .SetUIActive(i), this.GetItem(9)
                .SetUIActive(e), i && t.ShowActTypeIds[0] && (this.Kwm = t.ShowActTypeIds[0], this.Ywm(this
                    .Kwm)), e && t.ShowActTypeIds[1] && (this.Xwm = t.ShowActTypeIds[1], this.zwm(this.Xwm))
                ) : this.GetExtendToggle(5)
            .RootUIComp.SetUIActive(!1))
    }
    Ywm(t) {
        var i, t = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityTitleTags(t);
        t && (i = t.TogIcon, this.SetSpriteByPath(i, this.GetSprite(7), !1), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(8), t.TagName))
    }
    zwm(t) {
        var i, t = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityTitleTags(t);
        t && (i = t.TogIcon, this.SetSpriteByPath(i, this.GetSprite(10), !1), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(11), t.TagName))
    }
    SetTitleByTextId(t, ...i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t, i)
    }
    SetTitleByText(t) {
        this.GetText(0)
            .SetText(t)
    }
    SetTimeTextByText(t) {
        var i = this.GetText(1);
        i ? i.SetText(t) : Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 37,
            "[活动][DEBUG] SetTimeTextByText.Text不存在")
    }
    SetTimeTextVisible(t) {
        this.GetText(1) ? this.GetItem(12)
            .SetUIActive(t) : Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 37,
                "[活动][DEBUG] SetTimeTextVisible.Text不存在")
    }
    SetTimeTextByTextId(t, ...i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t, i)
    }
    SetBgTextureByPath(t, i) {
        this.SetTextureByPath(t, this.GetTexture(2), void 0, i)
    }
    SetBgTextureVisible(t) {
        this.GetTexture(2)
            .SetUIActive(t)
    }
    SetSubTitleVisible(t) {
        this.GetText(3)
            .SetUIActive(!1)
    }
    SetSubTitleByTextId(t, ...i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t, i)
    }
    SetSubTitleByText(t) {
        this.GetText(3)
            .SetText(t)
    }
    SetSubTitleIconVisible(t) {
        this.GetSprite(4)
            .SetUIActive(t)
    }
    SetSubTitleIconByPath(t, i) {
        this.SetSpriteByPath(t, this.GetSprite(4), !0, void 0, i)
    }
    SetTogActPlayTypeVisible(t) {
        this.GetExtendToggle(5)
            .RootUIComp.SetUIActive(t)
    }
}
exports.ActivityTitleTypeA = ActivityTitleTypeA;
//# sourceMappingURL=ActivityTitleTypeA.js.map
