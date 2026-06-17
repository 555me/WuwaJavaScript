"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueShopView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    SurvivorsRogueCardShopItem_1 = require("../../Card/SurvivorsRogueCardShopItem"),
    SurvivorsRogueViewBase_1 = require("./Components/SurvivorsRogueViewBase");
class SurvivorsRogueShopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CommandIncId = 0, this.Command = void 0, this.qwd = void 0, this.Qwd = void 0,
            this.Kwd = !0, this.c6d = void 0, this.aZd = 0, this.Xwd = e => {
                this.Command.IsFinished || this.Command.RequestCommand([e.VTd.w5n])
            }, this.Ywd = (i, t) => {
                this.Command.RequestLock(i.VTd.w5n, t, e => {
                    e && (i.Y5n = t, this.Qwd?.GetLayoutItemByKey(i.VTd.w5n)
                        ?.CardItem?.SetLock(t))
                })
            }, this.zwd = () => {
                var e = this.Command.GetViewInfo();
                ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData.GetCurrencyCount() >= e.RefreshCost ?
                    (this.Kwd = !0, this.Command.RequestCommand([Protocol_1.Aki.Protocol.tbd.Proto_Refresh])) :
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "SurvivorsStore_InsufficientCurrencyTips")
            }, this.L1i = () => {
                var e;
                !ModelManager_1.ModelManager.SurvivorsRogueModel.NotTipsShopPurchaseAvailable && this.Command
                    .IsShopPurchaseAvailable() ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(385))
                        .HasToggle = !0, e.ToggleTextKey = "SurvivorsShopConfirmationDialog_PrompText", e
                        .FunctionMap.set(2, () => {
                            this.Command.Execute()
                        }), e.SetToggleFunction(e => {
                            ModelManager_1.ModelManager.SurvivorsRogueModel.NotTipsShopPurchaseAvailable = e
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) :
                    this.Command.Execute()
            }, this.Y5i = () => {
                var e = new SurvivorsRogueCardShopItem_1.SurvivorsRogueCardShopItem;
                return e.OnPurchaseBtnClickCallback = this.Xwd, e.OnClickLockCallback = this.Ywd, e
                    .OnStateChangeCallback = this.Nwd, e
            }, this.Nwd = (e, i) => {
                this.Qwd.DeselectCurrentGridProxy(), this.d6d(!1), i && (this.Qwd.SelectGridProxy(e.c5n), this
                    .c6d = e, this.d6d(!0))
            }, this.ITt = () => {
                var e = ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData.GetCurrencyCount() >= this
                    .aZd,
                    i = this.GetText(6);
                i.SetChangeColor(!e, i.changeColor)
            }, this.vAd = () => {
                this.qwd.RoleStatePanel.RoleGrid?.SetLevelUp()
            }, this.yAd = (e, i) => {
                i && this.qwd.RoleStatePanel.GetWeaponGrid(e)
                    ?.SetLevelUp()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UITexture],
            [6, UE.UIText]
        ], this.BtnBindInfo = [
            [3, this.zwd],
            [4, this.L1i]
        ]
    }
    CloseView() {
        this.CloseMe()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SurvivorsRogueRoleGainUpdate, this.vAd),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SurvivorsRogueWeaponGainUpdate, this.yAd),
            ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData.BehaviorDelegate
            .AddTreeVarUpdateDelegate(IQuest_1.ESurvivorsRougeSystemVarType.Gold, this.ITt)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SurvivorsRogueRoleGainUpdate, this.vAd),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SurvivorsRogueWeaponGainUpdate, this.yAd),
            ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData.BehaviorDelegate
            .RemoveTreeVarUpdateDelegate(IQuest_1.ESurvivorsRougeSystemVarType.Gold, this.ITt)
    }
    async OnBeforeStartAsync() {
        var e;
        this.CommandIncId = this.OpenParam.CommandIncId, this.CommandIncId ? !(e = ModelManager_1.ModelManager
            .SurvivorsRogueModel.CommandQueue.GetCommandByIncId(this.CommandIncId)) || (this.Command = e,
            e = [], this.Qwd = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), this.Y5i,
                void 0, !0), this.qwd = new SurvivorsRogueViewBase_1.SurvivorsRogueViewBase, e.push(this.qwd
                .CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner())), await Promise.all(e), this.qwd.SetMainTitleVisible(!1), await this.Z$1(),
            this.Command.AfterDelete) ? this.CloseMe() : this.Command.BindView(this) : Log_1.Log
        .CheckError() && Log_1.Log.Error("SurvivorsRogue", 37, "[SurvivorsRogue] 界面打开时缺少CommandIncId")
    }
    OnBeforeDestroy() {
        this.Command?.BindView(void 0)
    }
    Refresh() {
        var e = new UiAsyncTask_1.UiAsyncTask("SurvivorsRogueShopView.Refresh", async () => {
            await this.Z$1()
        });
        this.RunAsyncTask(e)
    }
    async Z$1() {
        var e, i = this.Command.GetViewInfo();
        i && (this.aZd = i.RefreshCost, this.GetText(6)
            .SetText(this.aZd.toString()), this.ITt(), this.Qwd.DeselectCurrentGridProxy(), this.d6d(!1),
            e = this.Kwd, this.Kwd = !1, await this.Qwd.RefreshByDataAsync(i.DataList, e))
    }
    d6d(e) {
        if (this.c6d) {
            var i = this.c6d.VTd;
            switch (i.R5n) {
                case "kTd":
                    var t = i.kTd.DTd;
                    if (e && (t.F6n === t.wJs || this.c6d.O2s)) return;
                    this.qwd.RoleStatePanel.RoleGrid?.SetSelectOn(e);
                    break;
                case "qTd":
                    var t = i.qTd.zys,
                        r = i.qTd.xTd;
                    if (e && (r.F6n === r.wJs || this.c6d.O2s)) return;
                    this.qwd.RoleStatePanel.GetWeaponGrid(t)
                        ?.SetSelectOn(e)
            }
        }
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if (!(e.length <= 0)) {
            var i = e[0];
            if ("ShopCardLock" === i) return (t = (this.Qwd?.GetLayoutItemByIndex(0))
                ?.CardItem?.GetGuideUiItem("0")) ? [t, t] : void 0;
            if ("SurvivorFightInfo" === i) {
                if (e.length < 3) return;
                var t = e[2];
                if ("FirstWeapon" === t) return this.qwd?.RoleStatePanel?.GetGuideUiItemAndUiItemForShowEx(e);
                if ("FirstTwoWeapon" === t) return (t = this.GetGuideUiItem("3")) ? [t, t] : void 0
            }
            return "EvolveBar" === i ? (this.Qwd?.GetLayoutItemByIndex(0))
                ?.GetGuideUiItemAndUiItemForShowEx(e) : void 0
        }
    }
}
exports.SurvivorsRogueShopView = SurvivorsRogueShopView;
//# sourceMappingURL=SurvivorsRogueShopView.js.map
