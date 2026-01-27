"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SunSpiritModel = void 0;
const UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    SunSpiritConfig_1 = require("./SunSpiritConfig"),
    SunSpiritData_1 = require("./SunSpiritData"),
    SunSpiritDefine_1 = require("./SunSpiritDefine"),
    SunSpiritOccupiedByGearState_1 = require("./SunSpiritState/SunSpiritOccupiedByGearState"),
    SUN_SPIRIT_FACE_ID = 0,
    SUN_SPIRIT_EYE_ID = 1,
    SUN_SPIRIT_BODY_ID = 2,
    SUN_SPIRIT_RING_ID = 3,
    appearanceConfigMap = new Map([
        ["FaceID_Riling", SUN_SPIRIT_FACE_ID],
        ["EyeID_Riling", SUN_SPIRIT_EYE_ID],
        ["BodyID_Riling", SUN_SPIRIT_BODY_ID],
        ["RingID_Riling", SUN_SPIRIT_RING_ID]
    ]),
    SUN_SPIRIT_CONFIG_DA_PATH = "/Game/Aki/Data/Gameplay/SunSpirit/DA_SunSpiritConfig_Default.DA_SunSpiritConfig_Default";
class DoubleKeyIndexSet extends Map {
    AddValToSet(e, i, t) {
        let r = this.get(e),
            n = (r || (r = new Map, this.set(e, r)), r.get(i));
        n || (n = new Set, r.set(i, n)), n.add(t)
    }
    DeleteValFromSet(e, i, t) {
        var r, n = this.get(e);
        n && (r = n.get(i)) && (r.delete(t), 0 === r.size && n.delete(i), 0 === n.size) && this.delete(e)
    }
    GetSet(e, i) {
        return this.get(e)?.get(i)
    }
}
class TripleKeyIndexMap extends Map {
    GetVal(e, i, t) {
        return this.get(e)?.get(i)?.get(t)
    }
    SetVal(e, i, t, r) {
        let n = this.get(e),
            a = (n || (n = new Map, this.set(e, n)), n.get(i));
        a || (a = new Map, n.set(i, a)), a.set(t, r)
    }
    DelVal(e, i, t) {
        var r, n = this.get(e);
        n && (r = n.get(i)) && (r.delete(t), 0 === r.size && n.delete(i), 0 === n.size) && this.delete(e)
    }
    HasVal(e, i, t) {
        return !!this.get(e)?.get(i)?.has(t)
    }
    GetValMap(e, i) {
        return this.get(e)?.get(i)
    }
}
class SunSpiritModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.k$m = !1, this.GmOverrideIsSunSpiritEnable = !1, this.IsUsingGmOverrideSunSpiritEnable = !1, this._sm = new Map, this.csm = new DoubleKeyIndexSet, this.q$m = new TripleKeyIndexMap, this.msm = [], this.fsm = 0, this.O9f = ResourceSystem_1.ResourceSystem.InvalidId, this.G9f = void 0
    }
    GetIsSunSpiritEnable() {
        return !Info_1.Info.IsBuildShipping && this.IsUsingGmOverrideSunSpiritEnable ? this.GmOverrideIsSunSpiritEnable : this.k$m
    }
    SetIsSunSpiritEnable(e) {
        this.k$m = e
    }
    gsm() {
        return 0 < this.msm.length ? this.msm.pop() : ++this.fsm
    }
    OnInit() {
        return this.LoadAndInitSunSpiritConfig(!0), !0
    }
    OnClear() {
        return this._sm.clear(), this.q$m.clear(), this.csm.clear(), this.O9f !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.O9f), this.O9f = ResourceSystem_1.ResourceSystem.InvalidId), !0
    }
    AddOrUpdateSunSpiritDataByPb(e, i = !0) {
        let t = this.GetSunSpiritDataByPlayerIdAndConfigId(ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), e.r6n, e.A5n);
        t && (this.csm.DeleteValFromSet(t.PlayerId, t.AreaId, t.SunSpiritId), this.q$m.DelVal(t.PlayerId, t.InstId, t.ConfigId)), t || (t = new SunSpiritData_1.SunSpiritData(this.gsm()), this._sm.set(t.SunSpiritId, t)), t.SetOrUpdateSunSpiritBasicDataByProto(e), this.q$m.SetVal(t.PlayerId, t.InstId, t.ConfigId, t.SunSpiritId), this.csm.AddValToSet(t.PlayerId, t.AreaId, t.SunSpiritId), i && t.RefreshSunSpiritStateByCachedProto(!1)
    }
    RemoveSunSpirit(e) {
        var i = this._sm.get(e);
        i && (this.csm.DeleteValFromSet(i.PlayerId, i.AreaId, e), this.q$m.DelVal(i.PlayerId, i.InstId, i.ConfigId), this._sm.delete(e), this.msm.push(e))
    }
    GetSunSpiritDataById(e) {
        return this._sm.get(e)
    }
    GetSunSpiritDataByPlayerIdAndConfigId(e, i, t) {
        e = this.q$m.GetVal(e, i, t);
        if (e) return this.GetSunSpiritDataById(e)
    }
    GetSunSpiritAreaIdByConfigId(e, i) {
        e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetInstanceMapConfigId(e);
        return void 0 === e || void 0 === (i = ModelManager_1.ModelManager.CreatureModel?.GetCompleteEntityData(i, e)) ? 0 : (0, IComponent_1.getComponent)(i.ComponentsData, "SunSpiritCollectComponent")?.AreaId ?? 0
    }
    GetSunSpiritConfigByConfigId(e, i) {
        e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetInstanceMapConfigId(e);
        if (void 0 !== e) {
            i = ModelManager_1.ModelManager.CreatureModel?.GetCompleteEntityData(i, e);
            if (void 0 !== i) return (0, IComponent_1.getComponent)(i.ComponentsData, "SunSpiritCollectComponent")
        }
    }
    GetSunSpiritAppearanceInfoByConfigId(i, t) {
        var r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetInstanceMapConfigId(i);
        if (void 0 !== r) {
            r = ModelManager_1.ModelManager.CreatureModel?.GetCompleteEntityData(t, r);
            if (void 0 !== r) {
                r = (0, IComponent_1.getComponent)(r.ComponentsData, "NpcPerformComponent");
                if (void 0 !== r) {
                    r = r.NpcPerformState?.Configs;
                    if (r) {
                        let e = void 0;
                        for (const _ of r)
                            if ("常态" === _.State) {
                                e = _.MaterialDa;
                                break
                            } if (e && "" !== e) {
                            var n = ResourceSystem_1.ResourceSystem.Load(e, UE.PD_CharacterControllerData_C);
                            if (n?.IsValid()) {
                                var a = new Array;
                                for (let e = 0; e < appearanceConfigMap.size; ++e) a.push(0);
                                var o = n.CustomFloatParameters.Num();
                                for (let e = 0; e < o; ++e) {
                                    var s = n.CustomFloatParameters.Get(e),
                                        S = s.ParameterName.toString(),
                                        s = s.ParameterValue.Loop.Constant;
                                    appearanceConfigMap.has(S) && (a[appearanceConfigMap.get(S)] = s)
                                }
                                var u = UE.NewArray(UE.BuiltinFloat);
                                for (const p of a) u.Add(p);
                                return u
                            }
                            Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 50, "加载日灵外观DA失败", ["InstId", i], ["ConfigId", t], ["Path", e])
                        }
                    }
                }
            }
        }
    }
    GetAllSunSpiritDataByPlayerIdAndAreaId(e = ModelManager_1.ModelManager.CreatureModel?.GetPlayerId() ?? 0, i = ModelManager_1.ModelManager.AreaModel?.AreaInfo?.AreaId ?? 0, t = !1, r, n = []) {
        for (const s of t ? ModelManager_1.ModelManager.AreaModel?.GetAllAreaIdInheritableById(i) ?? [] : [i]) {
            var a = this.csm.GetSet(e, s);
            if (a?.size)
                for (const S of a) {
                    var o = this._sm.get(S);
                    !o || r && !r(o) || n.push(o)
                }
        }
        return n
    }
    GetSunSpiritNumByPlayerIdAndAreaId(e = ModelManager_1.ModelManager.CreatureModel?.GetPlayerId() ?? 0, i = ModelManager_1.ModelManager.AreaModel?.AreaInfo?.AreaId ?? 0, t = !1, r) {
        var n = [i];
        if (t) {
            let e = i;
            for (; e = ConfigManager_1.ConfigManager.AreaConfig?.GetParentAreaId(e);) n.push(e)
        }
        let a = 0;
        for (const S of n) {
            var o = this.csm.GetSet(e, S);
            if (o?.size)
                if (r)
                    for (const u of o) {
                        var s = this._sm.get(u);
                        s && r(s) && ++a
                    } else a += o.size
        }
        return a
    }
    GetSunSpiritConfig() {
        return this.G9f || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SunSpirit", 39, "日灵: 获取配置时配置异步加载尚未完成，触发同步加载兜底，需要关注加载性能"), this.G9f = new SunSpiritConfig_1.SunSpiritConfig, this.LoadAndInitSunSpiritConfig(!1)), this.G9f
    }
    LoadAndInitSunSpiritConfig(e = !0, i = SUN_SPIRIT_CONFIG_DA_PATH) {
        if (this.O9f !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.O9f), this.O9f = ResourceSystem_1.ResourceSystem.InvalidId), e) {
            let t = !1;
            e = ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.BP_SunSpiritConfig_C, (e, i) => {
                t = !0, this.OnLoadSunSpiritConfig(e, i)
            });
            t || (this.O9f = e)
        } else this.OnLoadSunSpiritConfig(ResourceSystem_1.ResourceSystem.Load(i, UE.BP_SunSpiritConfig_C), i)
    }
    OnLoadSunSpiritConfig(e, i) {
        this.O9f = ResourceSystem_1.ResourceSystem.InvalidId, e?.IsValid() ? (this.G9f || (this.G9f = new SunSpiritConfig_1.SunSpiritConfig), this.G9f.UpdateFromUeData(e)) : Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39, "加载日灵配置DA失败", ["Path", i])
    }
    GetDebugString() {
        let e = "",
            i = (e += `日灵开启:${this.GetIsSunSpiritEnable()}
`, ModelManager_1.ModelManager.AreaModel?.GetCurrentAreaId());
        for (e += "当前区域:" + i; i = i && ConfigManager_1.ConfigManager.AreaConfig?.GetParentAreaId(i);) e += " ∈ " + i;
        e = (e += "\n日灵信息:\n") + `总数(客户端)=${this._sm.size}

`;
        for (const r of this._sm.values()) {
            e = (e = (e = (e = (e = (e += "ID=" + r.SunSpiritId) + (` 	配置ID=` + r.ConfigId)) + (` 	副本ID=` + r.InstId)) + (` 	区域ID=` + r.AreaId)) + ` 	状态=${r.StateType}(${SunSpiritDefine_1.sunSpiritStateTypeToString[r.StateType]})`) + ` 
 	位置=[${r.Location?.ToString()}]`;
            var t = r.GetSunSpiritState();
            3 === t.StateType && t instanceof SunSpiritOccupiedByGearState_1.SunSpiritOccupiedByGearState && (e = (e += `
 	占用机关配置ID=` + t.GearConfigId) + ` 	占用机关插槽Index=` + t.GearSocketIndex), e += "\n"
        }
        return e
    }
}
exports.SunSpiritModel = SunSpiritModel;
//# sourceMappingURL=SunSpiritModel.js.map