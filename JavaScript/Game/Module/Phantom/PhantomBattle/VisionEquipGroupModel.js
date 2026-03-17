"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionEquipGroupModel = exports.VisionAssembleAttrData = exports.VisionEquipGroupData = void 0;
const ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ServerStorageUtil_1 = require("../../../ServerStorage/ServerStorageUtil"),
    CommonComponentDefine_1 = require("../../Common/CommonComponentDefine"),
    PhantomDataBase_1 = require("./Data/PhantomDataBase");
class VisionEquipGroupData {
    constructor() {
        this.Xy = 0, this.he = "", this.Zh_ = new Array
    }
    GetIndex() {
        return this.Xy
    }
    GetName() {
        return this.he
    }
    GetVisionUniqueIdList() {
        return this.Zh_
    }
    Phrase(e, r) {
        this.Xy = e, this.he = r.H8n, this.Zh_ = r.w5n
    }
}
exports.VisionEquipGroupData = VisionEquipGroupData;
class VisionAssembleAttrData {
    constructor() {
        this.CompareMode = !1, this.AttrId = 0, this.IfPercentage = !1, this.CurrentValue = 0, this.CompareValue = 0
    }
    GetPriority() {
        var e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetVisionAttrSortArray().findIndex(e => e === this.AttrId);
        return -1 === e ? 0 : 999 - e
    }
    GetId() {
        var e = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexInfo(this.AttrId);
        return e ? e.Id : 0
    }
}
exports.VisionAssembleAttrData = VisionAssembleAttrData;
class VisionEquipGroupModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.el_ = new Array, this.FilterDataLength = 0, this.dP_ = (e, r) => {
            var t = r.GetPriority(),
                a = e.GetPriority(),
                o = 0 !== t,
                i = 0 !== a;
            return o && i ? t === a ? (r.IfPercentage ? 0 : 1) - (e.IfPercentage ? 0 : 1) : t - a : o ? -1 : i ? 1 : r.GetId() - e.GetId()
        }
    }
    RefreshVisionEquipGroupData(r) {
        this.el_ = new Array;
        var t = r.length;
        for (let e = 0; e < t; e++) {
            var a = new VisionEquipGroupData;
            a.Phrase(e, r[e]), this.el_.push(a)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionGroupDataUpdate)
    }
    CheckVisionListIfInGroup(t) {
        var e = this.el_.length;
        for (let r = 0; r < e; r++) {
            var a = this.el_[r];
            let e = !0;
            for (const o of t)
                if (!a.GetVisionUniqueIdList().includes(o)) {
                    e = !1;
                    break
                } if (e) return !0
        }
        return !1
    }
    GetVisionEquipGroupList() {
        return this.el_
    }
    GetVisionEquipGroupDataByIndex(r) {
        return this.el_.find(e => e.GetIndex() === r)
    }
    GetVisionFetterDataByIncIdList(r) {
        var t = new Array,
            a = r.length;
        for (let e = 0; e < a; e++) {
            var o = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(r[e]);
            o && t.push(o)
        }
        var e = PhantomDataBase_1.PhantomDataBase.CalculateFetterByPhantomBattleData(t),
            e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterMapResultBySuitMap(e);
        const i = new Array;
        return e.forEach((e, a) => {
            e.forEach((e, r) => {
                var t = new PhantomDataBase_1.VisionFetterData;
                t.FetterGroupId = a, t.FetterId = r, t.NeedActiveNum = e, t.ActiveFetterGroupNum = e, t.ActiveState = !0, i.push(t)
            })
        }), i
    }
    GetVisionAssembleViewAttrData(e, r, t) {
        let a = [];
        if (-1 === e) {
            var o = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t);
            a = Array.from(o.GetPhantomData().GetIncrIdList())
        } else {
            o = this.GetVisionEquipGroupDataByIndex(e);
            if (!o) return [];
            a = o.GetVisionUniqueIdList()
        }
        e = this.tl_(a, r);
        return r && (o = this.il_(t, r), this.rl_(e, o)), e.sort(this.dP_)
    }
    rl_(t, a) {
        var e = a.length;
        for (let r = 0; r < e; r++) {
            var o, i = a[r];
            let e = !1;
            for (const n of t)
                if (n.AttrId === i.AttrId && n.IfPercentage === i.IfPercentage) {
                    n.CompareValue = i.CurrentValue, e = !0;
                    break
                } e || ((o = new VisionAssembleAttrData).AttrId = i.AttrId, o.IfPercentage = i.IfPercentage, o.CompareValue = i.CurrentValue, o.CompareMode = !0, t.push(o))
        }
    }
    il_(e, r) {
        e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e).GetPhantomData().GetIncrIdList();
        return this.tl_(Array.from(e), r)
    }
    tl_(r, t) {
        var a = new Array,
            o = r.length;
        for (let e = 0; e < o; e++) {
            var i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(r[e]);
            if (i) {
                for (const p of i.GetPhantomMainProp()) {
                    var n, s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomMainPropertyItemId(p.Yws),
                        u = s.AddType === CommonComponentDefine_1.RATIO;
                    let e = !1;
                    for (const g of a)
                        if (g.AttrId === s.PropId && g.IfPercentage === u) {
                            g.CurrentValue += p.e5n, e = !0;
                            break
                        } e || ((n = new VisionAssembleAttrData).AttrId = s.PropId, n.IfPercentage = u, n.CurrentValue += p.e5n, n.CompareMode = t, a.push(n))
                }
                for (const h of i.GetPhantomSubProp()) {
                    var l, f = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(h.Yws),
                        _ = f.AddType === CommonComponentDefine_1.RATIO;
                    let e = !1;
                    for (const m of a)
                        if (m.AttrId === f.PropId && m.IfPercentage === _) {
                            m.CurrentValue += h.e5n, e = !0;
                            break
                        } e || ((l = new VisionAssembleAttrData).AttrId = f.PropId, l.IfPercentage = _, l.CurrentValue += h.e5n, l.CompareMode = t, a.push(l))
                }
            }
        }
        return a
    }
    SaveLocalTopTipState(e) {
        e = e ? 1 : 0;
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.VisionTopTipsState, e)
    }
    GetLocalTipsState() {
        return 1 === LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.VisionTopTipsState)
    }
    GetVisionGroupFirstOpenState() {
        var e = ModelManager_1.ModelManager.FunctionModel.IsOpen(10075);
        return ServerStorageUtil_1.ServerStorageUtil.OverrideLocalBooleanToServerBoolean(LocalStorageDefine_1.ELocalStoragePlayerKey.FirstOpenVisionGroup, 13), (ModelManager_1.ModelManager.ServerStorageModel.Get(13).Get() ?? !0) && e
    }
    SaveVisionGroupFirstOpenState(e) {
        ModelManager_1.ModelManager.ServerStorageModel.Get(13).Set(e)
    }
}
exports.VisionEquipGroupModel = VisionEquipGroupModel;
//# sourceMappingURL=VisionEquipGroupModel.js.map