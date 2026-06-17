"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ShowerInviteView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    RoleDefine_1 = require("../../RoleUi/RoleDefine"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView"),
    ShowerInviteItem_1 = require("./Item/ShowerInviteItem"),
    ShowerRoleItem_1 = require("./Item/ShowerRoleItem");
class ShowerInviteView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.AW1 = void 0, this.lqe = void 0, this.m0o = [], this.PW1 = [], this.xW1 = 0,
            this.l7i = e => {
                "ShowerInviteView" === e.ViewName && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 78,
                    "OnCameraFinish:ShowerInviteView OnCameraFinish"), TimerSystem_1.TimerSystem.Next(
                () => {
                        this.GW1()
                    }))
            }, this.DW1 = () => {
                var e = new ShowerInviteItem_1.ShowerInviteItem;
                return e.BindRoleSelectCallback(this.BW1), e
            }, this.BW1 = e => {
                ModelManager_1.ModelManager.ShowerModel.InviteRole(e), this.Og()
            }, this.kW1 = e => {
                ModelManager_1.ModelManager.ShowerModel.ChangePos(e), this.Og(), this.wIi()
            }, this.xco = () => {
                ModelManager_1.ModelManager.ShowerModel.SendAndSave(), UiManager_1.UiManager.CloseAndOpenView(
                    "ShowerInviteView", "ShowerMainView")
            }, this.OW1 = () => {
                ModelManager_1.ModelManager.ShowerModel.LeftPos(), this.Og(), this.wIi()
            }, this.qW1 = () => {
                ModelManager_1.ModelManager.ShowerModel.RightPos(), this.Og(), this.wIi()
            }, this._5e = () => {
                ModelManager_1.ModelManager.ShowerModel.IsInShower ? UiManager_1.UiManager.CloseAndOpenView(
                    "ShowerInviteView", "ShowerMainView") : (ModelManager_1.ModelManager.ShowerModel
                    .ClearCurInviteRoles(), this.CloseMe()), AudioSystem_1.AudioSystem.PostEvent(
                    "play_ui_com_cam_whoosh")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [4, UE.UIItem],
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.xco],
            [6, this.OW1],
            [7, this.qW1]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.GetItem(4),
            e = (this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(e
                    .GetOwner()), this.lqe.SetCloseCallBack(this._5e), this.AW1 = new LoopScrollView_1
                .LoopScrollView(this.GetLoopScrollViewComponent(0), this.GetItem(1)
                    .GetOwner(), this.DW1), this.GetItem(9)),
            i = this.GetItem(10),
            t = this.GetItem(11),
            r = new ShowerRoleItem_1.ShowerRoleItem,
            e = (await r.CreateThenShowByActorAsync(e.GetOwner()), new ShowerRoleItem_1.ShowerRoleItem),
            i = (await e.CreateThenShowByActorAsync(i.GetOwner()), new ShowerRoleItem_1.ShowerRoleItem);
        await i.CreateThenShowByActorAsync(t.GetOwner()), this.PW1.length = 0, this.PW1.push(r), this.PW1.push(
            e), this.PW1.push(i)
    }
    OnStart() {
        var e = this.OpenParam;
        ModelManager_1.ModelManager.ShowerModel.SetShowerSeatConfigIds(e)
    }
    OnBeforeShow() {
        var e, i = ModelManager_1.ModelManager.RoleModel.GetRoleList();
        const o = ModelManager_1.ModelManager.EditFormationModel.GetCurrentFormationData?.GetRoleIdList ?? [],
            s = [];
        for (const t of o) t > RoleDefine_1.ROBOT_DATA_MIN_ID && s.push(ConfigManager_1.ConfigManager.RoleConfig
            .GetTrialRoleConfig(t)
            ?.ParentId ?? 0);
        for (const r of i) ModelManager_1.ModelManager.RoleModel.IsMainRole(r.GetRoleId()) || (e = {
            RoleInstance: r,
            IsInFormation: o.includes(r.GetRoleId()) || s.includes(r.GetRoleId())
        }, this.m0o.push(e));
        this.m0o.sort((e, i) => {
            var e = e.RoleInstance,
                i = i.RoleInstance,
                t = o.includes(e.GetRoleId()) || s.includes(e.GetRoleId()),
                r = o.includes(i.GetRoleId()) || s.includes(i.GetRoleId());
            return t || r ? t && r ? 0 : t ? 1 : -1 : (r = e.GetFavorData()
                .GetFavorLevel()) !== (t = i.GetFavorData()
                .GetFavorLevel()) ? t - r : i.GetRoleCreateTime() - e.GetRoleCreateTime()
        });
        for (const a of this.PW1) a.SetUiActive(!1);
        ModelManager_1.ModelManager.ShowerModel.ResetCurInviteRoles(), this.kW1(ModelManager_1.ModelManager
            .ShowerModel.CurSelectPosIndex)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUiBlendInTimeCameraFinished, this.l7i)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUiBlendInTimeCameraFinished, this.l7i)
    }
    GW1() {
        var e = ModelManager_1.ModelManager.ShowerModel.PosCount,
            i = Math.min(e, this.PW1.length);
        for (let e = this.xW1 = 0; e < i; ++e) {
            var t = this.PW1[e],
                r = ModelManager_1.ModelManager.ShowerModel.GetShowerSeatEntityByPos(e),
                r = t.SetPos(e, r);
            t.SetUiActive(r), r && (this.xW1 += 1)
        }
        for (let e = 0; e < this.xW1; ++e) this.PW1[e].BindPosChangeCallback(this.kW1);
        this.FW1()
    }
    FW1() {
        for (let e = 0; e < this.xW1; ++e) {
            var i = this.PW1[e],
                t = ModelManager_1.ModelManager.ShowerModel.GetRoleInstanceByPos(e);
            i.RefreshRoleInfo(ModelManager_1.ModelManager.ShowerModel.CurSelectPosIndex, t)
        }
    }
    Og() {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), "ShowerInvitePos", ModelManager_1.ModelManager
                .ShowerModel.CurSelectPosIndex + 1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5),
                "ShowerInviteNumber", ModelManager_1.ModelManager.ShowerModel.GetInviteNumString()), this.AW1
            ?.RefreshByData(this.m0o), this.FW1()
    }
    wIi() {
        var i = ModelManager_1.ModelManager.ShowerModel.GetRoleInstanceByPos(ModelManager_1.ModelManager
            .ShowerModel.CurSelectPosIndex);
        if (i) {
            let e = 0;
            for (this.AW1.DeselectCurrentGridProxy(); e < this.m0o.length && i.GetRoleId() !== this.m0o[e]
                .RoleInstance.GetRoleId(); e++);
            this.AW1.ScrollToGridIndex(e), this.AW1.SelectGridProxy(e)
        }
    }
}
exports.ShowerInviteView = ShowerInviteView;
//# sourceMappingURL=ShowerInviteView.js.map
