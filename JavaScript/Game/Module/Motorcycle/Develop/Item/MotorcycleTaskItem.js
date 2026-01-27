"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTaskItem = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    MotorcycleTaskTagItem_1 = require("./MotorcycleTaskTagItem");
class MotorcycleTaskItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.rcf = 0, this.Uou = 0, this.TDe = void 0, this.It_ = void 0, this.Pe = void 0, this.vjf = () => {
            this.Pe && 2 === this.Pe.Type && (this.yjf(), this.TDe = TimerSystem_1.TimerSystem.Forever(this.Sjf, TimeUtil_1.TimeUtil.InverseMillisecond))
        }, this.Sjf = t => {
            this.Pe.EndTime - TimeUtil_1.TimeUtil.GetServerTime() <= 0 ? (this.It_.SetUiActive(!1), this.yjf()) : (this.It_.SetUiActive(!0), this.It_.Refresh(this.Pe))
        }, this.ocf = () => {
            var t = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(this.rcf).TpItemId;
            ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(t)
        }, this.ncf = () => {
            var t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetWaitRewardTaskIds(this.rcf);
            ControllerHolder_1.ControllerHolder.MotorcycleDevelopController.RequestMotorTechTaskOneKeyReward(t)
        }, this.scf = () => {
            this.Uou <= 0 || SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.Uou)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [7, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [8, UE.UIText],
            [9, UE.UITexture],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.ocf],
            [6, this.ncf],
            [5, this.scf]
        ]
    }
    async OnBeforeStartAsync() {
        this.It_ = new MotorcycleTaskTagItem_1.MotorcycleTaskTagItem, await this.It_.CreateThenShowByResourceIdAsync("UiItem_MotorcycleTaskTag", this.GetItem(10)), this.It_.SetUiActive(!1)
    }
    OnBeforeDestroy() {
        this.yjf()
    }
    Refresh(i, t, e) {
        this.Pe = i, this.rcf = i.TreeType;
        var s = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTaskConfig(i.TaskId),
            r = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(this.rcf);
        if (s && r) {
            this.Uou = s.JumpId;
            var h = i.ProcessInfo.Current,
                a = i.ProcessInfo.Target,
                r = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(r.TpItemId).Icon,
                h = (this.GetText(1).SetText(h + "/" + a), this.GetText(8).SetText("+" + s.RewardTpCount), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), s.Title), this.SetTextureByPath(r, this.GetTexture(9)), i.RewardInfo.WaitRewardCount),
                a = i.RewardInfo.RewardedCount,
                r = i.RewardInfo.MaxRewardCount;
            0 < h ? (this.GetItem(2).SetUIActive(!1), this.GetItem(3).SetUIActive(!1), this.GetItem(7).SetUIActive(!1), this.GetButton(5).RootUIComp.SetUIActive(!1), this.GetButton(6).RootUIComp.SetUIActive(!0)) : (0 < r && r <= a ? (this.GetItem(2).SetUIActive(!1), this.GetItem(3).SetUIActive(!0), this.GetItem(7).SetUIActive(!0), this.GetButton(5).RootUIComp.SetUIActive(!1)) : (h = 0 < s.JumpId, this.GetItem(2).SetUIActive(!h), this.GetItem(3).SetUIActive(!1), this.GetItem(7).SetUIActive(!1), this.GetButton(5).RootUIComp.SetUIActive(h)), this.GetButton(6).RootUIComp.SetUIActive(!1));
            let t = !1;
            3 === i.Type ? t = !0 : 2 === i.Type && (r = TimeUtil_1.TimeUtil.GetServerTime(), t = i.EndTime > r), this.It_.SetUiActive(t), t && this.It_.Refresh(i), this.vjf()
        }
    }
    yjf() {
        this.TDe && (TimerSystem_1.TimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
    GetBtnGet() {
        return this.GetButton(6).RootUIComp
    }
    GetNavigationItem() {
        return this.GetItem(11)
    }
}
exports.MotorcycleTaskItem = MotorcycleTaskItem;
//# sourceMappingURL=MotorcycleTaskItem.js.map