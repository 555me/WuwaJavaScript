"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingBossTabItem = void 0;
const UE = require("ue"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    BossPilingDefine_1 = require("../../BossPilingDefine");
class BossPilingBossTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.CurrentId = 0, this.CurrentData = void 0, this.IsSelectOnCb = void 0, this
            .OnToggleStateChangeFunction = void 0, this.Layout = void 0, this.z0d = () =>
            new BossPilingBossAchievementStar, this.Yai = i => {
                this.OnToggleStateChangeFunction && (this.GetItem(6)
                    ?.SetUIActive(!1), this.OnToggleStateChangeFunction(this.CurrentId))
            }, this.sxC = () => {
                var i;
                this.h4C() || (i = PublicUtil_1.PublicUtil.GetConfigTextByKey("BossPilingActivity_Main03"), i =
                    ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.CurrentData.UnlockTime,
                        i), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByText(i))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UITexture],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIText]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .OnStateChange.Add(this.Yai), this.GetExtendToggle(0)
            .OnUndeterminedClicked.Add(this.sxC), this.Layout = new GenericLayout_1.GenericLayout(this
                .GetHorizontalLayout(2), this.z0d)
    }
    OnBeforeDestroy() {
        this.GetExtendToggle(0)
            .OnStateChange.Remove(this.Yai), this.GetExtendToggle(0)
            .OnUndeterminedClicked.Remove(this.sxC)
    }
    Refresh(i, t, s) {
        this.CurrentData = i, this.UpdateInfo()
    }
    OnTick() {
        return !(!this.CurrentData || this.CurrentData.IsUnlock || (this.h4C() ? (this.UpdateInfo(!0), 1) : (
            this.RefreshRemainTime(), 0)))
    }
    UpdateInfo(i = !1) {
        var t = this.CurrentData.Id !== this.CurrentId,
            s = (this.CurrentId = this.CurrentData.Id, ConfigManager_1.ConfigManager.BossPilingConfig
                .GetLevelInfo(this.CurrentId)),
            e = this.h4C();
        if (this.GetItem(9)
            ?.SetUIActive(!e), this.GetItem(8)
            ?.SetUIActive(e), this.GetSprite(7)
            ?.SetUIActive(e), e) {
            this.GetText(1)
                ?.ShowTextNew(s.LevelName);
            var e = ModelManager_1.ModelManager.BossPilingModel.GetActivityData(),
                r = e.GetStarAchievement(this.CurrentId);
            if (t || i) {
                var h = [];
                for (let i = 0; i < r[1]; i++) h.push(i < r[0]);
                this.Layout.RefreshByData(h, void 0, !0)
            }
            t = !!this.IsSelectOnCb && this.IsSelectOnCb(this.CurrentId), i = (t && e.ClearLevelRedDotById(this
                    .CurrentData.Id), this.GetItem(6)
                ?.SetUIActive(e.CheckLevelRedDotById(this.CurrentData.Id)), this.Oei(t), this
                .SetTextureByPath(s.ToggleUnlock, this.GetTexture(5)), BossPilingDefine_1
                .BossPilingScoreTexMap.get(r[0]));
            this.GetSprite(4)
                ?.SetUIActive(void 0 !== i), i && (e = ConfigManager_1.ConfigManager.UiResourceConfig
                    .GetResourcePath(i), this.SetSpriteByPath(e, this.GetSprite(4), !1))
        } else this.RefreshRemainTime(), this.GetExtendToggle(0)
            .SetToggleState(2), this.SetTextureByPath(s.ToggleLock, this.GetTexture(5)), this.GetItem(6)
            ?.SetUIActive(!1)
    }
    RefreshRemainTime() {
        var i = PublicUtil_1.PublicUtil.GetConfigTextByKey("BossPilingActivity_Main03"),
            i = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.CurrentData.UnlockTime, i);
        this.GetText(10)
            ?.SetText(i)
    }
    Oei(i, t = !1) {
        this.GetExtendToggle(0)
            .SetToggleState(i ? 1 : 0, t)
    }
    h4C() {
        var i;
        return !!this.CurrentData.IsUnlock || ((i = this.CurrentData.UnlockTime <= TimeUtil_1.TimeUtil
            .GetServerTime()) && (this.CurrentData.IsUnlock = !0), i)
    }
}
exports.BossPilingBossTabItem = BossPilingBossTabItem;
class BossPilingBossAchievementStar extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite]
        ]
    }
    Refresh(i, t, s) {
        this.GetSprite(1)
            ?.SetUIActive(i)
    }
}
//# sourceMappingURL=BossPilingBossTabItem.js.map
