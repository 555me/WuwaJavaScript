"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipChoseRoleView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    RhythmShipController_1 = require("../RhythmShipController");
class RhythmShipChoseRoleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.tFe = void 0, this.ebl = void 0, this.$tC = 0, this.nFe =
        () => {
            var t = new RhythmShipChoseRoleItem;
            return t.OnClickToggleCallBack = this.m3f, t
        }, this.m3f = (t, i) => {
            this.ebl?.SetToggleState(0), this.ebl = i, this.$tC = t
        }, this.L3e = () => {
            this.$tC && this.$tC !== ModelManager_1.ModelManager.RhythmShipModel.ActivityData
                ?.CurrentRole && RhythmShipController_1.RhythmShipController.RhythmChangePartnerRoleRequest(
                    this.$tC), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.L3e]
        ]
    }
    async OnBeforeStartAsync() {
        var t = this.GetItem(4);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(t
            .GetOwner()), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        })
    }
    OnStart() {
        var t = ModelManager_1.ModelManager.RhythmShipModel.ActivityData;
        t && (this.$tC = t.CurrentRole ?? 0, this.tFe = new GenericLayout_1.GenericLayout(this
                .GetHorizontalLayout(1), this.nFe), t = ConfigManager_1.ConfigManager.RhythmShipConfig
            .GetRhythmRoleAll() ?? [], this.tFe.RefreshByData(t, () => {
                for (const t of this.tFe?.GetLayoutItemList() ?? []) t.SetCurrentLevelSelectState(t
                    .RoleId === this.$tC)
            }, !0))
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        if ("RoleItem" === t[0]) {
            var t = Number(t[1]);
            if (0 <= t && t < (this.tFe?.GetLayoutItemList()
                    .length ?? 0)) return (t = this.tFe?.GetItemByIndex(t)) ? [t, t] : void 0
        }
    }
}
exports.RhythmShipChoseRoleView = RhythmShipChoseRoleView;
class RhythmShipChoseRoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.RoleId = 0, this.DKi = !1, this.HtC = !1, this.OnClickToggleCallBack = void 0,
            this.kqe = t => {
                var i;
                this.DKi ? (this.OnClickToggleCallBack?.(this.RoleId, this.GetExtendToggle(6)), this.DKi && this
                    .HtC && RhythmShipController_1.RhythmShipController.RhythmSetRedDotRequest(void 0,
                        void 0, [this.RoleId])) : (i = ConfigManager_1.ConfigManager.RhythmShipConfig
                    .GetRhythmRoleById(this.RoleId), ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsByTextId(i?.LockTips ?? "RhythmShipRoleLockTips"), this.OnClickToggleCallBack?.
                    (0, this.GetExtendToggle(6)))
            }, this.FtC = (t, i, e) => {
                e?.includes(this.RoleId) && (this.HtC = !1, this.GetItem(9)
                    .SetUIActive(!1))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [7, UE.UIItem],
            [6, UE.UIExtendToggle],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.kqe]
        ]
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, this.FtC)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, this.FtC)
    }
    Refresh(t, i, e) {
        var s = ModelManager_1.ModelManager.RhythmShipModel.ActivityData;
        s && (this.RoleId = t, t = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmRoleById(this
            .RoleId)) && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t.RoleNameText), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(4), t.RoleDesText), this.SetTextureByPath(t
                .RoleHeadTexture, this.GetTexture(0)), t.SkillIcon ? (this.GetItem(1)
                .SetUIActive(!0), this.SetTextureByPath(t.SkillIcon, this.GetTexture(2))) : this.GetItem(1)
            .SetUIActive(!1), this.DKi = s.RoleUnlockList.includes(this.RoleId), this.GetItem(5)
            .SetUIActive(!this.DKi), this.HtC = ModelManager_1.ModelManager.RhythmShipModel
            .GetRoleRedDotActive(this.RoleId), this.GetItem(9)
            .SetUIActive(this.HtC))
    }
    SetCurrentLevelSelectState(t) {
        this.GetItem(7)
            .SetUIActive(t), this.GetExtendToggle(6)
            .SetToggleState(t ? 1 : 0, !0)
    }
}
//# sourceMappingURL=RhythmShipChoseRoleView.js.map
