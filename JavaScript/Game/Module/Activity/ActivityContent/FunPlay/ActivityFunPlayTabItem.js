"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityFunPlayTabItem = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ROME_ICON_PATH = "/Game/Aki/UI/UIResources/Common/Atlas/SP_ComRomeText_0{0}.SP_ComRomeText_0{1}";
class ActivityFunPlayTabItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ScrollViewDelegate = void 0, this.GridIndex = 0, this.DisplayIndex = 0, this
            .yuu = void 0, this.qFe = !1, this.jbe = t => {
                1 === t && this.ScrollViewDelegate.SelectGridProxy(this.GridIndex, this.DisplayIndex, !0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UISprite],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.jbe]
        ]
    }
    TryBindRedDot() {
        !this.qFe && this.yuu && (this.qFe = !0, RedDotController_1.RedDotController.BindRedDot(
                "ActivityFunPlay", this.GetItem(10), void 0, this.yuu.GetChallengeId()), RedDotController_1
            .RedDotController.BindRedDot("ActivityFunPlay", this.GetItem(6), void 0, this.yuu
                .GetChallengeId()))
    }
    OnStart() {
        this.GetExtendToggle(0)
            .SetToggleState(0, !1)
    }
    OnBeforeDestroy() {
        this.yuu && (RedDotController_1.RedDotController.UnBindGivenUi("ActivityFunPlay", this.GetItem(10), this
            .yuu.GetChallengeId()), RedDotController_1.RedDotController.UnBindGivenUi("ActivityFunPlay",
            this.GetItem(6), this.yuu.GetChallengeId()))
    }
    Og() {
        this.WNe(), this.mGe(), this.GFe(), this.NFe()
    }
    WNe() {
        this.yuu && this.SetTextureByPath(this.yuu.GetBackgroundTexturePath(), this.GetTexture(11))
    }
    mGe() {
        this.yuu && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), this.yuu.GetTabTitle())
    }
    GFe() {
        var t;
        this.yuu && (t = this.yuu.CheckRewardStatus(Protocol_1.Aki.Protocol.iWc.Proto_FunPlayRewarded), this
            .GetSprite(3)
            .SetUIActive(t), this.GetSprite(8)
            .SetUIActive(t), this.GetSprite(2)
            .SetUIActive(!1), t = (this.GridIndex + 1)
            .toString(), this.SetSpriteByPath(StringUtils_1.StringUtils.Format(ROME_ICON_PATH, t, t), this
                .GetSprite(7), !1))
    }
    NFe() {
        this.yuu && (this.GetItem(9)
            .SetUIActive(!this.yuu.GetIsUnlock()), this.GetItem(5)
            .SetUIActive(!this.yuu.GetIsUnlock()), this.GetItem(4)
            .SetUIActive(!this.yuu.GetIsUnlock()))
    }
    Refresh(t, e, i) {
        this.yuu = t, this.TryBindRedDot(), this.Og()
    }
    Clear() {}
    OnSelected(t) {
        this.yuu && (this.GetExtendToggle(0)
            .SetToggleState(1, t), ModelManager_1.ModelManager.ActivityFunPlayModel.SetCurrentChallengeData(
                this.yuu.GetChallengeId()), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnSelectActivityFunPlayChallengeItem), this.yuu.RefreshUnlockRedDot())
    }
    OnDeselected(t) {
        this.GetExtendToggle(0)
            .SetToggleState(0, t)
    }
    GetKey(t, e) {
        return this.GridIndex
    }
}
exports.ActivityFunPlayTabItem = ActivityFunPlayTabItem;
//# sourceMappingURL=ActivityFunPlayTabItem.js.map
