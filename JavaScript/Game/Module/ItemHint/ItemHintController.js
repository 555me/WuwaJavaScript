"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ItemHintController = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../Ui/UiManager");
ItemHintDefines_1 = require("./Data/ItemHintDefines");
ItemHintDefine_1 = require("./ItemHintDefine");
showBgTypeToView = {
    [0]: void 0,
    1: "ItemRewardView",
    2: "ItemRewardView",
    3: "SceneGameplayItemRewardView"
};
class ItemHintController extends UiControllerBase_1.UiControllerBase
{
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(29445; this.HandleItemRewardNotify)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(29445)
    }
    static qgi(e)
    {
        e.length <= 0 || ItemHintController.Ggi() && ModelManager_1.ModelManager.ItemHintModel.MainInterfaceInsertItemRewardInfo(e)
    }
    static Ggi()
    {
        var e;
        return !!this.KT1(!0) || !(!(e = UiManager_1.UiManager.GetViewByName("PlotView")) || e.IsRegister) || !(!(e = UiManager_1.UiManager.GetViewByName("FunctionOpenView")) || e.IsRegister)
    }
    static AddItemRewardList(e)
    {
        ModelManager_1.ModelManager.ItemHintModel.AddItemRewardList(e)
    }
    static CombineAllShowItems(e, t)
    {
        const o = new Array;
        var n = new Map;
        r = e.gws;
        if (r)
        {
            for (const s of Object.keys(r))
            {
                var i, a;
                _ = r[s];
                if (_)
                {
                    const o = _.O9n;
                    if (o)
                        for (const I of o) I.m9n && ((i = ConfigManager_1.ConfigManager.RewardConfig.GetDropShowPlan(I.W9n)) ? 0 !== i.ShowBg && (n.has(I.L8n) ? n.get(I.L8n).ItemCount += I.m9n : (i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(I.L8n), (a = new ItemHintDefines_1.ItemRewardInfo).ItemId = I.L8n; a.ItemCount = I.m9n; a.Quality = i.QualityId, n.set(a.ItemId, a))) : Log_1.Log.CheckError() && Log_1.Log.Error("ItemHint", 17, "缺少ShowPlan配置", ["showPlanId", I.W9n]))
                }
            }
            for (const l of n.values()) o.push(l);
            t && o.sort((e, t) => e.Quality !== t.Quality ? e.Quality - t.Quality : e.ItemId - t.ItemId)
        }
        return o
    }
    static ConvertRewardListToItem(e)
    {
        var t = [];
        for (const n of e)
        {
            var o = [
            {
                IncId: 0,
                ItemId: n.ItemId
            }, n.ItemCount];
            t.push(o)
        }
        return t
    }
    static GetFirstShowBgDropGroup(e)
    {
        var t = e.gws;
        if (t)
            for (const r of Object.keys(t))
            {
                var o = t[r];
                if (o)
                {
                    o = o.O9n;
                    if (o)
                        for (const i of o)
                        {
                            var n = i.W9n;
                            n = ConfigManager_1.ConfigManager.RewardConfig.GetDropShowPlan(n);
                            if (n)
                            {
                                if (0 !== n.ShowBg) return n
                            }
                            else Log_1.Log.CheckError() && Log_1.Log.Error("ItemHint", 17, "缺少ShowPlan配置", ["showPlanId", i.W9n])
                        }
                }
            }
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerLevelChanged; this.x2e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerExpChanged; this.Ngi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkStart; this.Ogi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkEnd; this.Ogi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView; this.Ogi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.Ogi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActiveBattleView; this.Ogi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddWeaponItemList; this.wdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddPhantomItemList; this.bdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddFavorItem; this.kgi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddOrnamentItemList; this.Wmp)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerLevelChanged; this.x2e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerExpChanged; this.Ngi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkStart; this.Ogi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkEnd; this.Ogi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.Ogi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.Ogi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActiveBattleView; this.Ogi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddWeaponItemList; this.wdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddPhantomItemList; this.bdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddFavorItem; this.kgi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddOrnamentItemList; this.Wmp)
    }
    static AddCommonItemList(e)
    {
        var t = [];
        o = ModelManager_1.ModelManager.InventoryModel;
        for (const i of e)
        {
            var n = i.s5n;
            if (n !== ItemHintDefine_1.EXP_ITEM_ID)
            {
                n = o.GetCommonItemData(n);
                if (n)
                {
                    var n = n.GetLastCount();
                    r = i.m9n;
                    n = n ? r - n : r;
                    if (!(n < 0))
                    {
                        let e = 0;
                        i instanceof Protocol_1.Aki.Protocol.s5s && (e = i.b9n);
                        r = {
                            s5n: i.s5n,
                            m9n: n,
                            b9n: e
                        };
                        t.push(r)
                    }
                }
            }
        }
        ItemHintController.qgi(t)
    }
    static AddRecallItemList(e)
    {
        var t, o;
        n = [];
        for ([t, o] of e) t === ItemHintDefine_1.EXP_ITEM_ID || o <= 0 || n.push(
        {
            s5n: t,
            m9n: o,
            b9n: 0
        });
        ItemHintController.qgi(n)
    }
    static AddRoguelikeItemList(e, t)
    {
        e = {
            s5n: e,
            m9n: t,
            b9n: 0
        };
        ModelManager_1.ModelManager.ItemHintModel.MainInterfaceInsertItemRewardInfo([e])
    }
    static AddAbyssItemList(e)
    {
        var t, o;
        n = [];
        for ([t, o] of e)
        {
            var r = {
                s5n: t,
                m9n: o,
                b9n: 0
            };
            n.push(r)
        }
        ModelManager_1.ModelManager.ItemHintModel.MainInterfaceInsertItemRewardInfo(n)
    }
    static AddItemRewardInfoList(e)
    {
        e = e.map(e => (
        {
            s5n: e[0],
            m9n: e[1],
            b9n: 0
        }));
        ModelManager_1.ModelManager.ItemHintModel.MainInterfaceInsertItemRewardInfo(e)
    }
    static KT1(e = !1)
    {
        var t;
        return !!UiManager_1.UiManager.IsViewOpen("BattleView") || !!UiManager_1.UiManager.IsViewOpen("DangoMonopolyMainView") && (t = ConfigManager_1.ConfigManager.ActivityDangoMonopolyConfig, e ? t.GetIsPushHintShow() : t.GetIsOpenHintShow())
    }
    static OnTick(e)
    {
        this.CheckItemHint(), ModelManager_1.ModelManager.ItemHintModel.Visibility && (ControllerHolder_1.ControllerHolder.ItemController.CheckNewItemTips(); this.CheckItemReward())
    }
    static CheckItemReward()
    {
        if (ModelManager_1.ModelManager.ItemHintModel.IsItemRewardListEmpty) this.IsPrintNoRewardReason && Log_1.Log.CheckDebug() && Log_1.Log.Debug("ItemHint", 38, "[NoRewardReason][CheckItemReward]当前状态不允许显示入包列表:ItemHint的入包列表为空");
        else if (UiManager_1.UiManager.IsViewOpen("ItemRewardView") || UiManager_1.UiManager.IsViewOpen("SceneGameplayItemRewardView") || ModelManager_1.ModelManager.SundryModel.IsBlockTips) this.IsPrintNoRewardReason && Log_1.Log.CheckDebug() && Log_1.Log.Debug("ItemHint", 38, "[NoRewardReason][CheckItemReward]当前状态不允许显示入包列表:ItemRewardView或SceneGameplayItemRewardView界面在打开中，或者已经屏蔽弹窗", ["IsItemRewardViewOpen", UiManager_1.UiManager.IsViewOpen("ItemRewardView")], ["IsSceneGameplayItemRewardViewOpen", UiManager_1.UiManager.IsViewOpen("SceneGameplayItemRewardView")], ["IsBlockTips", ModelManager_1.ModelManager.SundryModel.IsBlockTips]);
        else
        {
            var t = ModelManager_1.ModelManager.ItemHintModel.PeekItemRewardListFirst().ItemReward?.gws;
            if (t)
            {
                let e = void 0;
                for (const i of Object.keys(t))
                {
                    var o = t[i];
                    if (o)
                    {
                        o = o.O9n;
                        if (o)
                            for (const a of o)
                            {
                                var n = a.W9n;
                                r = ConfigManager_1.ConfigManager.RewardConfig.GetDropShowPlan(n);
                                if (r)
                                {
                                    if (0 !== r.ShowBg && a.m9n && void 0 === e)
                                    {
                                        e = r.ShowBg;
                                        break
                                    }
                                }
                                else Log_1.Log.CheckError() && Log_1.Log.Error("ItemHint", 17, "缺少showPlan配置", ["showPlanId", n])
                            }
                    }
                }
                switch (e)
                {
                    case 0:
                        this.IsPrintNoRewardReason && Log_1.Log.CheckDebug() && Log_1.Log.Debug("ItemHint", 38, "[NoRewardReason][CheckItemReward]当前状态不允许显示入包列表:没有对应showBg配置");
                        break;
                    case 1:
                    case 2:
                    case 3:
                        UiManager_1.UiManager.OpenView(showBgTypeToView[e])
                }
            }
            else ModelManager_1.ModelManager.ItemHintModel.ShiftItemRewardListFirst();
            this.IsPrintNoRewardReason && Log_1.Log.CheckDebug() && Log_1.Log.Debug("ItemHint", 38, "[NoRewardReason][CheckItemReward]当前状态不允许显示入包列表:Proto_RewardItems为空")
        }
    }
    static CheckItemHint()
    {
        ModelManager_1.ModelManager.ItemHintModel.Visibility ? ModelManager_1.ModelManager.ItemHintModel.IsMainInterfaceDataEmpty && ModelManager_1.ModelManager.ItemHintModel.IsPriorInterfaceDataEmpty ? this.IsPrintNoRewardReason && Log_1.Log.CheckDebug() && Log_1.Log.Debug("ItemHint", 38, "[NoRewardReason][CheckItemHint]当前状态不允许显示入包列表:入包列表数据为空") : UiManager_1.UiManager.IsViewOpen("ItemHintView") ? this.IsPrintNoRewardReason && Log_1.Log.CheckDebug() && Log_1.Log.Debug("ItemHint", 38, "[NoRewardReason][CheckItemHint]当前状态不允许显示入包列表:ItemHintView在打开中") : ModelManager_1.ModelManager.SundryModel.IsBlockTips ? this.IsPrintNoRewardReason && Log_1.Log.CheckDebug() && Log_1.Log.Debug("ItemHint", 38, "[NoRewardReason][CheckItemHint]当前状态不允许显示入包列表:当前已经屏蔽弹窗") : UiManager_1.UiManager.OpenView("ItemHintView") : this.IsPrintNoRewardReason && Log_1.Log.CheckDebug() && Log_1.Log.Debug("ItemHint", 38, "[NoRewardReason][CheckItemHint]当前状态不允许显示入包列表:Visibility为false")
    }
}
exports.ItemHintController = ItemHintController, (_a = ItemHintController).IsTickEvenPausedInternal = !0;
ItemHintController.IsPrintNoRewardReason = !1;
ItemHintController.HandleItemRewardNotify = t =>
{
    var o = t.gws;
    if (o)
    {
        var n = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(t.P6n);
        let e = void 0;
        if (n.ShowBg)
            for (const _ of Object.keys(o))
            {
                var r = o[_];
                if (r)
                {
                    r = r.O9n;
                    if (r)
                        for (const s of r)
                        {
                            var i = s.W9n;
                            a = ConfigManager_1.ConfigManager.RewardConfig.GetDropShowPlan(i);
                            a ? 0 !== a.ShowBg && s.m9n && (void 0 === e ? e = a.ShowBg : e !== a.ShowBg && Log_1.Log.CheckError() && Log_1.Log.Error("ItemHint", 17, "一次掉落有多个不同背景的掉落组，请检查配置", ["dropId", t.P6n])) : Log_1.Log.CheckError() && Log_1.Log.Error("ItemHint", 17, "缺少showPlan配置", ["showPlanId", i])
                        }
                }
            }
        else e = 0;
        switch (e)
        {
            case void 0:
            case 0:
                break;
            case 1:
            case 2:
            case 3:
                ItemHintController.AddItemRewardList(t)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnItemRewardNotify, t)
    }
};
ItemHintController.HandleRecallItemRewardNotify = e =>
{
    e = Protocol_1.Aki.Protocol.cns.create(
    {
        P6n: e.P6n,
        x9n: e.x9n,
        B9n: 0,
        J1m: 0,
        gws:
        {
            0: Protocol_1.Aki.Protocol.wR_.create(
            {
                O9n: e.gws
            })
        }
    });
    ItemHintController.HandleItemRewardNotify(e)
};
ItemHintController.x2e = (e, t, o, n, r, i, a) =>
{
    var _ = [];
    r = {
        s5n: ItemHintDefine_1.EXP_ITEM_ID,
        m9n: r,
        b9n: 0
    };
    _.push(r), ItemHintController.qgi(_)
};
ItemHintController.Ngi = (e, t, o) =>
{
    var n = [];
    e = {
        s5n: ItemHintDefine_1.EXP_ITEM_ID,
        m9n: e - t,
        b9n: 0
    };
    n.push(e), ItemHintController.qgi(n)
};
ItemHintController.wdi = (e, t, o) =>
{
    if (!t && o)
    {
        var n = [];
        for (const i of e)
        {
            var r = {
                s5n: i.s5n,
                m9n: 1,
                b9n: 0
            };
            n.push(r)
        }
        ItemHintController.qgi(n)
    }
};
ItemHintController.bdi = (e, t) =>
{
    if (t)
        for (const o of e) ModelManager_1.ModelManager.ItemModel.PushWaitPhantomItem(o.b9n)
};
ItemHintController.kgi = e =>
{
    e = {
        s5n: e[0].ItemId,
        m9n: e[1],
        b9n: 0
    };
    ItemHintController.qgi([e])
};
ItemHintController.Wmp = e =>
{
    var t = [];
    for (const o of e) t.push(
    {
        s5n: o[0].ItemId,
        m9n: o[1],
        b9n: 0
    });
    ModelManager_1.ModelManager.ItemHintModel.MainInterfaceInsertItemRewardInfo(t)
};
ItemHintController.Ogi = () =>
{
    var e = ModelManager_1.ModelManager.ItemHintModel.Visibility;
    let t = !1;
    var o = ModelManager_1.ModelManager.PlotModel.IsInHighLevelPlot();
    n = ModelManager_1.ModelManager.LoadingModel.IsLoadingView;
    r = _a.KT1();
    (t = !(o || !r || n)) !== e && (ModelManager_1.ModelManager.ItemHintModel.Visibility = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("ItemHint", 10, "奖励可视化状态改变", ["Visibility", t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ItemHintVisibilityChange, t))
};
//# sourceMappingURL=ItemHintController.js.map
