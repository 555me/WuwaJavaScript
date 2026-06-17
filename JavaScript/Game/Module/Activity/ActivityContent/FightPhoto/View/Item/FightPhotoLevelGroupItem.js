"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoLevelGroupItem = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    AutoAttachItem_1 = require("../../../../../AutoAttach/AutoAttachItem");
class FightPhotoLevelGroupItem extends AutoAttachItem_1.AutoAttachItem {
    constructor(t) {
        super(), this.Pe = void 0, this.TDe = void 0, this.OnToggleClickCallback = void 0, this
            .OnSelectCallback = void 0, this.CheckToggleCanClick = void 0, this.Q9d = () => {
                this.RefreshRedDot()
            }, this.N8e = () => {
                this.GetExtendToggle(0)
                    ?.SetToggleStateForce(1, !1), this.OnToggleClickCallback?.(this.GetItemIndex(), this.Pe)
            }, this.UHl = () => !this.CheckToggleCanClick || this.CheckToggleCanClick()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UITexture],
            [5, UE.UITexture],
            [6, UE.UIText],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            ?.CanExecuteChange.Bind(this.UHl)
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshFightPhotoLevelRedDot, this.Q9d)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshFightPhotoLevelRedDot, this.Q9d)
    }
    OnSelect() {
        this.Pe && this.OnSelectCallback && this.OnSelectCallback(this.GetItemIndex(), this.Pe), this
            .GetExtendToggle(0)
            ?.SetToggleStateForce(1, !1)
    }
    OnUnSelect() {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(0, !1)
    }
    OnRefreshItem(t) {
        var i = void 0 !== (this.Pe = t);
        this.GetItem(2)
            ?.SetUIActive(i && t.IsFinished), this.GetItem(3)
            ?.SetUIActive(i && !t.IsUnLock), this.GetTexture(4)
            ?.SetUIActive(i), this.GetTexture(5)
            ?.SetUIActive(i), this.GetText(6)
            ?.SetUIActive(!1), this.RefreshRedDot(), i ? (this.GetExtendToggle(0)
                .SetSelfInteractive(!0), t = this.Pe.IsUnLock ? this.Pe.RoleTextureLight : this.Pe
                .RoleTextureDark, this.SetTextureByPath(t, this.GetTexture(1)), this.SetTextureByPath(this.Pe
                    .NumTexture, this.GetTexture(4)), this.SetTextureByPath(this.Pe.NumTexture2, this
                    .GetTexture(5))) : (i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                    "T_BattlePhotoRoleEmpty"), this.SetTextureByPath(i, this.GetTexture(1)), this
                .GetExtendToggle(0)
                .SetSelfInteractive(!1)), this.Pe && !this.Pe.IsUnLock ? this.kot() : this.xHe()
    }
    hmd() {
        this.Pe && this.Pe.IsUnLock && this.OnRefreshItem(this.Pe)
    }
    kot() {
        this.xHe(), this.TDe = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            this.hmd()
        }, TimeUtil_1.TimeUtil.InverseMillisecond)
    }
    xHe() {
        void 0 !== this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
    RefreshRedDot() {
        var t = void 0 !== this.Pe && this.Pe.HasRedDot;
        this.GetItem(7)
            ?.SetUIActive(t)
    }
    OnMoveItem() {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(0, !1)
    }
}
exports.FightPhotoLevelGroupItem = FightPhotoLevelGroupItem;
//# sourceMappingURL=FightPhotoLevelGroupItem.js.map
