"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionEquipGroupModel = exports.VisionAssembleAttrData = exports.VisionEquipGroupData = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
ServerStorageUtil_1 = require("../../../ServerStorage/ServerStorageUtil");
CommonComponentDefine_1 = require("../../Common/CommonComponentDefine");
PhantomDataBase_1 = require("./Data/PhantomDataBase");
class VisionEquipGroupData
{
    constructor()
    {
        this.Xy = 0;
        this.he = "";
        this.Zh_ = new Array
    }
    GetIndex()
    {
        return this.Xy
    }
    GetName()
    {
        return this.he
    }
    GetVisionUniqueIdList()
    {
        return this.Zh_
    }
    Phrase(e, r)
    {
        this.Xy = e;
        this.he = r.H8n;
        this.Zh_ = r.w5n
    }
}
exports.VisionEquipGroupData = VisionEquipGroupData;
class VisionAssembleAttrData
{
    constructor()
    {
        this.CompareMode = !1;
        this.AttrId = 0;
        this.IfPercentage = !1;
        this.CurrentValue = 0;
        this.CompareValue = 0;
        this.IsHighLight = !1
    }
    GetPriority()
    {
        var e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetVisionAttrSortArray().findIndex(e => e === this.AttrId);
        return -1 === e ? 0 : 999 - e
    }
    GetId()
    {
        var e = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexInfo(this.AttrId);
        return e ? e.Id : 0
    }
}
exports.VisionAssembleAttrData = VisionAssembleAttrData;
class VisionEquipGroupModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.el_ = new Array;
        this.FilterDataLength = 0;
        this.dP_ = (e, r) =>
        {
            var t = r.GetPriority();
            o = e.GetPriority();
            a = 0 !== t;
            i = 0 !== o;
            return a && i ? t === o ? (r.IfPercentage ? 0 : 1) - (e.IfPercentage ? 0 : 1) : t - o : a ? -1 : i ? 1 : r.GetId() - e.GetId()
        }
    }
    RefreshVisionEquipGroupData(r)
    {
        this.el_ = new Array;
        var t = r.length;
        for (let e = 0; e < t; e++)
        {
            var o = new VisionEquipGroupData;
            o.Phrase(e, r[e]);
            this.el_.push(o)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionGroupDataUpdate)
    }
    CheckVisionListIfInGroup(t)
    {
        var e = this.el_.length;
        for (let r = 0; r < e; r++)
        {
            var o = this.el_[r];
            let e = !0;
            for (const a of t)
                if (!o.GetVisionUniqueIdList().includes(a))
                {
                    e = !1;
                    break
                } if (e) return !0
        }
        return !1
    }
    GetVisionEquipGroupList()
    {
        return this.el_
    }
    GetVisionUsedCountInGroup(e)
    {
        let r = 0;
        for (const t of this.el_)
            for (const o of t.GetVisionUniqueIdList()) o === e && r++;
        return r
    }
    CheckVisionConsumeBreakGroup(e, r)
    {
        var t = this.GetVisionUsedCountInGroup(e);
        return 0 !== t && (ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(e)?.GetStackCount() ?? 0) - r < t
    }
    GetVisionEquipGroupDataByIndex(r)
    {
        return this.el_.find(e => e.GetIndex() === r)
    }
    GetVisionFetterDataByIncIdList(r)
    {
        var t = new Array;
        o = r.length;
        for (let e = 0; e < o; e++)
        {
            var a = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(r[e]);
            a && t.push(a)
        }
        var e = PhantomDataBase_1.PhantomDataBase.CalculateFetterByPhantomBattleData(t);
        e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterMapResultBySuitMap(e);
        const i = new Array;
        return e.forEach((e, o) =>
        {
            e.forEach((e, r) =>
            {
                var t = new PhantomDataBase_1.VisionFetterData;
                t.FetterGroupId = o;
                t.FetterId = r;
                t.NeedActiveNum = e;
                t.ActiveFetterGroupNum = e;
                t.ActiveState = !0, i.push(t)
            })
        }), i
    }
    GetVisionAssembleViewAttrData(e, r, t)
    {
        let o = [];
        if (-1 === e)
        {
            var a = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t);
            o = Array.from(a.GetPhantomData().GetIncrIdList())
        }
        else
        {
            a = this.GetVisionEquipGroupDataByIndex(e);
            if (!a) return [];
            o = a.GetVisionUniqueIdList()
        }
        e = this.tl_(o, r);
        return r && (a = this.il_(t, r); this.rl_(e, a)), e.sort(this.dP_)
    }
    rl_(t, o)
    {
        var e = o.length;
        for (let r = 0; r < e; r++)
        {
            var a;
            i = o[r];
            let e = !1;
            for (const n of t)
                if (n.AttrId === i.AttrId && n.IfPercentage === i.IfPercentage)
                {
                    n.CompareValue = i.CurrentValue;
                    e = !0;
                    break
                } e || ((a = new VisionAssembleAttrData).AttrId = i.AttrId; a.IfPercentage = i.IfPercentage; a.CompareValue = i.CurrentValue; a.CompareMode = !0, t.push(a))
        }
    }
    il_(e, r)
    {
        e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e).GetPhantomData().GetIncrIdList();
        return this.tl_(Array.from(e), r)
    }
    tl_(r, t)
    {
        var o = new Array;
        a = r.length;
        for (let e = 0; e < a; e++)
        {
            var i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(r[e]);
            if (i)
            {
                for (const h of i.GetPhantomMainProp())
                {
                    var n;
                    s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomMainPropertyItemId(h.Yws);
                    u = s.AddType === CommonComponentDefine_1.RATIO;
                    let e = !1;
                    for (const c of o)
                        if (c.AttrId === s.PropId && c.IfPercentage === u)
                        {
                            c.CurrentValue += h.e5n;
                            e = !0;
                            break
                        } e || ((n = new VisionAssembleAttrData).AttrId = s.PropId; n.IfPercentage = u, n.CurrentValue += h.e5n; n.CompareMode = t, o.push(n))
                }
                for (const p of i.GetPhantomSubProp())
                {
                    var l;
                    f = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(p.Yws);
                    _ = f.AddType === CommonComponentDefine_1.RATIO;
                    let e = !1;
                    for (const g of o)
                        if (g.AttrId === f.PropId && g.IfPercentage === _)
                        {
                            g.CurrentValue += p.e5n;
                            e = !0;
                            break
                        } e || ((l = new VisionAssembleAttrData).AttrId = f.PropId; l.IfPercentage = _, l.CurrentValue += p.e5n; l.CompareMode = t, o.push(l))
                }
            }
        }
        return o
    }
    SaveLocalTopTipState(e)
    {
        e = e ? 1 : 0;
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.VisionTopTipsState, e)
    }
    GetLocalTipsState()
    {
        return 1 === LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.VisionTopTipsState)
    }
    GetVisionGroupFirstOpenState()
    {
        var e = ModelManager_1.ModelManager.FunctionModel.IsOpen(10075);
        return ServerStorageUtil_1.ServerStorageUtil.OverrideLocalBooleanToServerBoolean(LocalStorageDefine_1.ELocalStoragePlayerKey.FirstOpenVisionGroup, Protocol_1.Aki.Protocol.Wjg.Proto_FirstOpenVisionGroup), (ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_FirstOpenVisionGroup).Get() ?? !0) && e
    }
    SaveVisionGroupFirstOpenState(e)
    {
        ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_FirstOpenVisionGroup).Set(e)
    }
}
exports.VisionEquipGroupModel = VisionEquipGroupModel;
//# sourceMappingURL=VisionEquipGroupModel.js.map
