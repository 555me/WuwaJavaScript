"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PbEntityAssetElement = exports.PbPreloadAssetElement = exports.PlotAssetManager = exports.PlotUiAssetManager = exports.PlotUiAsset = exports.PlotAssetExtra = exports.ModelAssetElement = exports.ModelAssetBulletManager = exports.ModelAssetSkillManager = exports.PreloadSetting = exports.EntityAssetElement = exports.FightAssetManager = exports.BulletAssetManager = exports.SkillAssetManager = exports.CommonAssetElement = exports.AssetElement = exports.EntityMainAssetRecord = exports.PbDataAssetRecord = exports.CharacterAssetRecord = exports.TemplateDataAssetRecord = exports.StateMachineAssetRecord = exports.BulletAssetRecord = exports.SkillAssetRecord = exports.AssetRecord = exports.USE_DB = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../Core/Common/CustomPromise");
Log_1 = require("../../Core/Common/Log");
Stats_1 = require("../../Core/Common/Stats");
PriorityQueue_1 = require("../../Core/Container/PriorityQueue");
Macro_1 = require("../../Core/Preprocessor/Macro");
ResourceSystem_1 = require("../../Core/Resource/ResourceSystem");
DataTableUtil_1 = require("../../Core/Utils/DataTableUtil");
MapUtils_1 = require("../../Core/Utils/MapUtils");
ObjectUtils_1 = require("../../Core/Utils/ObjectUtils");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
GlobalData_1 = require("../GlobalData");
ConfigManager_1 = require("../Manager/ConfigManager");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
LguiUtil_1 = require("../Module/Util/LguiUtil");
UiConfig_1 = require("../Ui/Define/UiConfig");
UiActorPool_1 = require("../Ui/UiActorPool");
UiManager_1 = require("../Ui/UiManager");
GameModePromise_1 = require("../World/Define/GameModePromise");
FORBID_PATH = (exports.USE_DB = !1, "/Game/Aki/Scene/Assets/Temp");
class AssetRecord
{
    constructor()
    {
        this.AssetSet = new Set;
        this.ActorClass = new Array;
        this.Animations = new Array;
        this.Effects = new Array;
        this.Audios = new Array;
        this.Meshes = new Array;
        this.Materials = new Array;
        this.AnimationBlueprints = new Array;
        this.Others = new Array
    }
    AddActorClass(t)
    {
        return !!this.lar(t) && (this.ActorClass.push(t), !0)
    }
    AddAnimation(t)
    {
        this.lar(t) && this.Animations.push(t)
    }
    TryAddEffect(t)
    {
        let s = t;
        return t.includes("GA_") && (s = t.concat("_C")), (UE.KuroEditorUtilityLibrary.GetAssetData(s)?.AssetClass?.toString())?.startsWith("EffectModel") ? [t = this.AddEffect(s), t] : [this.AddOther(s), !1]
    }
    AddEffect(t)
    {
        return !!this.lar(t) && (this.Effects.push(t), !0)
    }
    AddAudio(t)
    {
        this.lar(t) && this.Audios.push(t)
    }
    AddMesh(t)
    {
        this.lar(t) && this.Meshes.push(t)
    }
    AddMaterial(t)
    {
        this.lar(t) && this.Materials.push(t)
    }
    AddAnimationBlueprint(t)
    {
        this.lar(t) && this.AnimationBlueprints.push(t)
    }
    AddOther(t)
    {
        return !!this.lar(t) && (this.Others.push(t), !0)
    }
    lar(t)
    {
        return !(!t?.length || (t.startsWith(FORBID_PATH) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 3, "[预加载] 不能搜集该目录的资源", ["Path", t]), 1) : this.AssetSet.has(t) || (this.AssetSet.add(t), 0)))
    }
    Copy(t)
    {
        for (const s of t.ActorClass) this.AddActorClass(s);
        for (const e of t.Animations) this.AddAnimation(e);
        for (const i of t.Effects) this.AddEffect(i);
        for (const r of t.Audios) this.AddAudio(r);
        for (const o of t.Meshes) this.AddMesh(o);
        for (const h of t.Materials) this.AddMaterial(h);
        for (const a of t.AnimationBlueprints) this.AddAnimationBlueprint(a);
        for (const l of t.Others) this.AddOther(l);
        return !0
    }
}
exports.AssetRecord = AssetRecord;
class SkillAssetRecord
{
    constructor()
    {
        this.SkillId = 0;
        this.ActorBlueprint = "";
        this.LoadType = 0;
        this.IsCommon = !1;
        this.HasMontagePath = !1;
        this.AssetRecord = new AssetRecord
    }
}
exports.SkillAssetRecord = SkillAssetRecord;
class BulletAssetRecord
{
    constructor()
    {
        this.BulletId = "";
        this.ActorBlueprint = "";
        this.AssetRecord = new AssetRecord
    }
}
exports.BulletAssetRecord = BulletAssetRecord;
class StateMachineAssetRecord
{
    constructor()
    {
        this.FsmKey = "";
        this.AssetRecord = new AssetRecord
    }
}
exports.StateMachineAssetRecord = StateMachineAssetRecord;
class TemplateDataAssetRecord
{
    constructor()
    {
        this.TemplateDataId = 0;
        this.AssetRecord = new AssetRecord
    }
}
exports.TemplateDataAssetRecord = TemplateDataAssetRecord;
class CharacterAssetRecord
{
    constructor()
    {
        this.RoleId = 0;
        this.AiId = 0;
        this.AssetRecord = new AssetRecord
    }
}
exports.CharacterAssetRecord = CharacterAssetRecord;
class PbDataAssetRecord
{
    constructor()
    {
        this.PbDataId = 0;
        this.AssetRecord = new AssetRecord
    }
}
exports.PbDataAssetRecord = PbDataAssetRecord;
class EntityMainAssetRecord
{
    constructor()
    {
        this.ModelId = 0;
        this.ActorClassPath = void 0;
        this.AssetRecord = new AssetRecord
    }
}
exports.EntityMainAssetRecord = EntityMainAssetRecord;
class AssetElement
{
    constructor(t)
    {
        this.XJr = void 0;
        this.AssetForIndexMap = new Map;
        this.HasError = !1;
        this.AssetPathSet = new Set;
        this.NeedLoadAssets = new Array;
        this.NeedLoadAssetTypes = new Array;
        this.LoadingSet = new Set;
        this.LoadedSet = new Set;
        this.AddObjectCallback = void 0;
        this.LoadPriority = 100;
        this.tFr = new Map;
        this.POr = new Map;
        this.gF1 = void 0;
        this.B7 = void 0, (this.XJr = t)?.MainAsset?.tFr && (this.tFr = t?.MainAsset.tFr), t?.MainAsset?.POr && (this.POr = t?.MainAsset.POr)
    }
    SetupReplaceEffect(t)
    {
        t = ResourceSystem_1.ResourceSystem.Load(t, UE.DataTable);
        t = DataTableUtil_1.DataTableUtil.GetDataTableAllRowFromTable(t);
        if (t.length)
            for (const e of t)
            {
                let s = e.NewEffect?.ToAssetPathName();
                if (s?.length && "None" !== s)
                {
                    let t = e.OldEffect.ToAssetPathName();
                    s.includes("GA_") && (s = s.concat("_C"); t = t.concat("_C"));
                    this.tFr.set(t, s)
                }
            }
        return this.tFr
    }
    SetupReplaceMontage(t)
    {
        t = ResourceSystem_1.ResourceSystem.Load(t, UE.DataTable);
        t = DataTableUtil_1.DataTableUtil.GetDataTableAllRowFromTable(t);
        if (t.length)
            for (const e of t)
            {
                var s = e.NewMontage?.ToAssetPathName();
                s?.length && "None" !== s && this.POr.set(e.OldMontage.ToAssetPathName(), e.NewMontage.ToAssetPathName())
            }
        return this.POr
    }
    GetEntityAssetElement()
    {
        return this.XJr
    }
    AddPromise(t)
    {
        t && (this.gF1 || (this.gF1 = new Set); this.gF1.add(t))
    }
    SetPromiseResult(t)
    {
        if (this.gF1)
        {
            var s = this.gF1;
            if (this.gF1 = void 0, "boolean" == typeof t)
                for (const e of s) e instanceof GameModePromise_1.GameModePromise ? e.SetResult(t) : e.SetResult(t ? 3 : 4);
            else
                for (const i of s) i instanceof GameModePromise_1.GameModePromise ? i.SetResult(3 === t) : i.SetResult(t)
        }
    }
    SetCallback(t)
    {
        this.B7 = t
    }
    ExecuteCallback()
    {
        var t = this.B7;
        this.B7 = void 0, t?.(!this.HasError)
    }
    CheckPath(t)
    {
        return !(!t || 0 === t.length) || (Log_1.Log.CheckError() && Log_1.Log.Error("World", 3, "搜集资源失败，asset=undefined或asset.length=0。"), !1)
    }
    AddPath(t)
    {
        return !this.AssetPathSet.has(t) && (this.AssetPathSet.add(t), !0)
    }
    AddObject(t, s)
    {
        return !this.LoadedSet.has(t) && (this.LoadedSet.add(t); this.AddObjectCallback?.(s, t), !0)
    }
    AddActorClass(t)
    {
        return !!this.CheckPath(t) && !!this.AddPath(t) && (this.NeedLoadAssets.push(t); this.NeedLoadAssetTypes.push(0), !0)
    }
    AddAnimation(t)
    {
        return !!this.CheckPath(t) && (t = this.POr.get(t) ?? t, !!this.AddPath(t)) && (this.NeedLoadAssets.push(t); this.NeedLoadAssetTypes.push(1), !0)
    }
    AddEffect(t)
    {
        if (!(Macro_1.NOT_SHIPPING_ENVIRONMENT && GlobalData_1.GlobalData.IsPlayInEditor && (ModelManager_1.ModelManager.GameModeModel.MapId < 3e3 || 4e3 < ModelManager_1.ModelManager.GameModeModel.MapId || 1 === ModelManager_1.ModelManager.GameModeModel.MapId)))
        {
            if (!this.CheckPath(t)) return !1;
            t = this.tFr.get(t) ?? t;
            if (!this.AddPath(t)) return !1;
            this.NeedLoadAssets.push(t);
            this.NeedLoadAssetTypes.push(2)
        }
        return !0
    }
    AddAudio(t)
    {
        return !!this.CheckPath(t) && !!this.AddPath(t) && (this.NeedLoadAssets.push(t); this.NeedLoadAssetTypes.push(3), !0)
    }
    AddMesh(t)
    {
        return !!this.CheckPath(t) && !!this.AddPath(t) && (this.NeedLoadAssets.push(t); this.NeedLoadAssetTypes.push(4), !0)
    }
    AddMaterial(t)
    {
        return !!this.CheckPath(t) && !!this.AddPath(t) && (this.NeedLoadAssets.push(t); this.NeedLoadAssetTypes.push(5), !0)
    }
    AddOther(t)
    {
        return !!this.CheckPath(t) && (t = this.tFr.get(t) ?? t, !!this.AddPath(t)) && (this.NeedLoadAssets.push(t); this.NeedLoadAssetTypes.push(7), !0)
    }
    AddAnimationBlueprint(t)
    {
        return !!this.CheckPath(t) && !!this.AddPath(t) && (this.NeedLoadAssets.push(t); this.NeedLoadAssetTypes.push(6), !0)
    }
    AddAsset(t, s)
    {
        switch (t)
        {
            case 0:
                return this.AddActorClass(s);
            case 1:
                return this.AddAnimation(s);
            case 2:
                return this.AddEffect(s);
            case 3:
                return this.AddAudio(s);
            case 4:
                return this.AddMesh(s);
            case 5:
                return this.AddMaterial(s);
            case 6:
                return this.AddAnimationBlueprint(s);
            case 7:
                return this.AddOther(s)
        }
        return !0
    }
    NeedLoadCount()
    {
        return this.NeedLoadAssets.length
    }
    AddLoading(t)
    {
        return !this.LoadedSet.has(t) && !this.LoadingSet.has(t) && (this.LoadingSet.add(t), !0)
    }
    RemoveLoading(t)
    {
        return this.LoadingSet.delete(t)
    }
    RemoveLoaded(t)
    {
        return this.LoadedSet.delete(t)
    }
    Loading()
    {
        return 0 < this.NeedLoadAssets.length || 0 < this.LoadingSet.size
    }
    Clear()
    {
        this.AssetForIndexMap.clear();
        this.AssetPathSet.clear();
        this.LoadedSet.clear();
        this.LoadingSet.clear()
    }
    PrintDebugInfo()
    {}
}
class CommonAssetElement extends(exports.AssetElement = AssetElement)
{
    AddObject(t, s)
    {
        return !!super.AddObject(t, s) && (this.AssetForIndexMap.set(t, ModelManager_1.ModelManager.PreloadModelNew.HoldPreloadObject.CommonAssets.Num()), ModelManager_1.ModelManager.PreloadModelNew.HoldPreloadObject.AddCommonAsset(s), !0)
    }
    PrintDebugInfo()
    {
        var s = ModelManager_1.ModelManager.PreloadModelNew.HoldPreloadObject.CommonAssets;
        let e = `
预加载的公共资源列表如下(数量:${s.Num()}):
`;
        var t, i;
        r = new Map;
        for ([t, i] of this.AssetForIndexMap) r.set(i, t);
        for (let t = 0; t < s.Num();
            ++t)
        {
            var o = s.Get(t);
            h = r.get(t);
            e += `    索引:${t}, Path:${h}, IsValid:${o?.IsValid()}, Name:${o?.IsValid()?o.GetName():void 0}
`
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Preload", 3, e)
    }
    Clear()
    {
        ModelManager_1.ModelManager.PreloadModelNew.HoldPreloadObject.ClearCommonAsset(), super.Clear()
    }
}
exports.CommonAssetElement = CommonAssetElement;
class SkillAssetManager
{
    constructor(t)
    {
        this.FightAssetManager = t;
        this.V$a = void 0;
        this.SkillAssetMap = new Map;
        this._ar = void 0
    }
    UT0()
    {
        if (!this.V$a)
        {
            this.V$a = new Map;
            var t = this.FightAssetManager.EntityAssetElement.BlueprintClassPath;
            t = (t?.length && ModelManager_1.ModelManager.PreloadModelNew.GetSkillPreloadData(t)?.forEach(t =>
            {
                this.DT0(t)
            }); this.FightAssetManager.EntityAssetElement);
            if (t instanceof EntityAssetElement && t.HasMorphAssets && t.MorphAssetsPaths)
                for (const s of t.MorphAssetsPaths) ModelManager_1.ModelManager.PreloadModelNew.GetSkillPreloadData(s)?.forEach(t =>
                {
                    this.DT0(t)
                })
        }
        return this.V$a
    }
    DT0(t)
    {
        let s = this.V$a.get(t.SkillId);
        s || (s = []; this.V$a.set(t.SkillId, s)), s.push(t)
    }
    GetEntitySkillPreloadBucket(t)
    {
        return this.UT0().get(t)
    }
    AddSkill(e, t)
    {
        return void 0 === this._ar && (SkillAssetManager.uMc.Start(); this._ar = UE.NewObject(UE.HoldPreloadObject.StaticClass(), GlobalData_1.GlobalData.GameInstance), SkillAssetManager.uMc.Stop());
        this.SkillAssetMap.has(e) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 3, "[预加载] 覆盖添加技能", ["SkillId", e]), t ? (this.SkillAssetMap.set(e, t); t.AddObjectCallback = (t, s) =>
        {
            4 !== this.FightAssetManager.EntityAssetElement.LoadState && this._ar.AddEntityAsset(e, t)
        }, !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("World", 3, "[预加载] assetElement无效，添加技能失败", ["SkillId", e]), !1)
    }
    RemoveSkill(t)
    {
        var s = this.SkillAssetMap.get(t);
        return !!s && (s.SetPromiseResult(4); this.SkillAssetMap.delete(t); this._ar?.RemoveEntityAssets(t), !0)
    }
    GetSkill(t)
    {
        t = this.SkillAssetMap.get(t);
        if (t) return t
    }
    ResetForLoadTypeChange()
    {
        this.V$a?.clear();
        for (var [t] of this.SkillAssetMap) this.RemoveSkill(t)
    }
    Clear()
    {
        for (var [, t] of this.SkillAssetMap) t.SetPromiseResult(4);
        this.SkillAssetMap.clear();
        this._ar?.Clear()
    }
}(exports.SkillAssetManager = SkillAssetManager).uMc = Stats_1.Stat.Create("Preload.AddSkill.NewObject");
class BulletAssetManager
{
    constructor(t)
    {
        this.FightAssetManager = t;
        this.BulletMapping = new Map;
        this.IndexMapping = new Map;
        this.BulletAssetMap = new Map;
        this._ar = void 0;
        this.jEe = -1
    }
    AddBullet(t, s)
    {
        if (void 0 === this._ar && (this._ar = UE.NewObject(UE.HoldPreloadObject.StaticClass(), GlobalData_1.GlobalData.GameInstance)); this.BulletMapping.has(t)) return Log_1.Log.CheckError() && Log_1.Log.Error("World", 3, "[预加载] 重复添加子弹", ["BulletId", t]), !1;
        if (!s) return Log_1.Log.CheckError() && Log_1.Log.Error("World", 3, "[预加载] assetElement无效，添加子弹失败", ["bulletId", t]), !1;
        const e = ++this.jEe;
        return this.BulletMapping.set(t, e);
        this.IndexMapping.set(e, t);
        this.BulletAssetMap.set(e, s);
        s.AddObjectCallback = (t, s) =>
        {
            4 !== this.FightAssetManager.EntityAssetElement.LoadState && this._ar.AddEntityAsset(e, t)
        }, !0
    }
    GetBullet(t)
    {
        t = this.BulletMapping.get(t);
        if (void 0 !== t) return this.BulletAssetMap.get(t)
    }
    RemoveBullet(t)
    {
        var s;
        e = this.BulletMapping.get(t);
        return void 0 !== e && ((s = this.BulletAssetMap.get(e)) && s.SetPromiseResult(4); this.IndexMapping.delete(e); this.BulletMapping.delete(t); this.BulletAssetMap.delete(e); this._ar?.RemoveEntityAssets(e), !0)
    }
    Clear()
    {
        for (var [, t] of this.BulletAssetMap) t.SetPromiseResult(4);
        this.jEe = -1;
        this.BulletMapping.clear();
        this.IndexMapping.clear();
        this.BulletAssetMap.clear();
        this._ar?.Clear()
    }
}
exports.BulletAssetManager = BulletAssetManager;
class FightAssetManager
{
    constructor(t)
    {
        this.EntityAssetElement = t;
        this.SkillAssetManager = new SkillAssetManager(this);
        this.BulletAssetManager = new BulletAssetManager(this)
    }
    Clear()
    {
        this.SkillAssetManager.Clear();
        this.BulletAssetManager.Clear()
    }
}
exports.FightAssetManager = FightAssetManager;
class EntityAssetElement
{
    constructor(t)
    {
        this.Promise = void 0;
        this.MainAsset = new AssetElement(this);
        this.FightAssetManager = new FightAssetManager(this);
        this.EntityHandle = void 0;
        this.CreatureDataComponent = void 0;
        this.CharacterLoadTypeList = [];
        this.Callbacks = void 0;
        this.LoadPriority = 100;
        this.HasMorphAssets = !1;
        this.MorphAssetsPaths = void 0;
        this.uar = 0;
        this.car = !1;
        this.mar = void 0;
        this.IsDestroy = !1;
        this.EntityHandle = t;
        this.CreatureDataComponent = t.Entity.GetComponent(0), (ModelManager_1.ModelManager.PreloadModelNew.LoadingNeedWaitEntitySet.has(t.Id) || this.CreatureDataComponent.IsRole()) && (this.LoadPriority = 101);
        t.Priority = Math.max(this.LoadPriority, t.Priority)
    }
    get LoadState()
    {
        return this.uar
    }
    set LoadState(t)
    {
        this.uar = t
    }
    get CollectMinorAsset()
    {
        return this.car
    }
    set CollectMinorAsset(t)
    {
        this.car = t
    }
    get Entity()
    {
        return this.EntityHandle?.Entity
    }
    get BlueprintClassPath()
    {
        return this.mar
    }
    set BlueprintClassPath(t)
    {
        this.mar = t
    }
    SetCharacterLoadTypes(e)
    {
        this.CharacterLoadTypeList.length === e.length && this.CharacterLoadTypeList.every((t, s) => t === e[s]) || (this.CharacterLoadTypeList = Array.from(e); this.FightAssetManager.SkillAssetManager.ResetForLoadTypeChange())
    }
    AddCallback(t)
    {
        t && (this.Callbacks || (this.Callbacks = new Array); this.Callbacks.push(t))
    }
    DoCallback(t)
    {
        if (this.Callbacks?.length)
        {
            for (const s of this.Callbacks) s(t);
            this.Callbacks = void 0
        }
    }
    ClearCallback()
    {
        this.Callbacks = void 0
    }
    Clear()
    {
        var t = this.Entity?.GetComponent(0)?.GetCreatureDataId();
        ModelManager_1.ModelManager.PreloadModelNew.HoldPreloadObject.RemoveEntityAssets(t);
        this.FightAssetManager.Clear();
        this.mar = void 0;
        this.EntityHandle = void 0;
        this.CreatureDataComponent = void 0;
        this.CharacterLoadTypeList.length = 0;
        this.car = !1;
        this.Callbacks && this.DoCallback(4);
        this.Callbacks = void 0;
        this.IsDestroy = !0
    }
    PrintDebugInfo()
    {}
}
exports.EntityAssetElement = EntityAssetElement;
class PreloadSetting
{
    static get UseNewPreload()
    {
        return PreloadSetting.dar
    }
    static SetUseNewPreload(t)
    {
        PreloadSetting.dar = t
    }
}(exports.PreloadSetting = PreloadSetting).Default = new PreloadSetting;
PreloadSetting.dar = !0;
PreloadSetting.LoadAllPreloadData = !1;
class ModelAssetSkillManager
{
    constructor(t)
    {
        this.ModelAssetElement = t;
        this.Ty1 = void 0;
        this.SkillAssetMap = new Map;
        this._ar = void 0
    }
    GetEntitySkillPreload(t)
    {
        var s;
        return this.Ty1 || (this.Ty1 = new Map, (s = this.ModelAssetElement.BlueprintClassPath)?.length && ModelManager_1.ModelManager.PreloadModelNew.GetSkillPreloadData(s)?.forEach(t =>
        {
            this.Ty1.set(t.SkillId, t)
        }));
        this.Ty1.get(t)
    }
    AddSkill(e, t)
    {
        return void 0 === this._ar && (ModelAssetSkillManager.uMc.Start(); this._ar = UE.NewObject(UE.HoldPreloadObject.StaticClass(), GlobalData_1.GlobalData.GameInstance), ModelAssetSkillManager.uMc.Stop());
        this.SkillAssetMap.has(e) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 3, "[预加载] 覆盖添加技能", ["SkillId", e]), t ? (this.SkillAssetMap.set(e, t); t.AddObjectCallback = (t, s) =>
        {
            this.ModelAssetElement.IsDestroy || this._ar.AddEntityAsset(e, t)
        }, !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("World", 3, "[预加载] assetElement无效，添加技能失败", ["SkillId", e]), !1)
    }
    Clear()
    {
        this.Ty1?.clear();
        this.SkillAssetMap.clear();
        this._ar?.Clear()
    }
}(exports.ModelAssetSkillManager = ModelAssetSkillManager).uMc = Stats_1.Stat.Create("Preload.AddSkill.NewObject");
class ModelAssetBulletManager
{
    constructor(t)
    {
        this.ModelAssetElement = t;
        this.ValueMapping = new Map;
        this.IndexMapping = new Map;
        this.AssetMap = new Map;
        this._ar = void 0;
        this.jEe = -1
    }
    AddAsset(t, s)
    {
        if (void 0 === this._ar && (ModelAssetBulletManager.pBu.Start(); this._ar = UE.NewObject(UE.HoldPreloadObject.StaticClass(), GlobalData_1.GlobalData.GameInstance), ModelAssetBulletManager.pBu.Stop()); this.ValueMapping.has(t)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 3, "[预加载] 重复添加", ["Id", t]), !1;
        if (!s) return Log_1.Log.CheckError() && Log_1.Log.Error("World", 3, "[预加载] assetElement无效，添加失败", ["Id", t]), !1;
        const e = ++this.jEe;
        return this.ValueMapping.set(t, e);
        this.IndexMapping.set(e, t);
        this.AssetMap.set(e, s);
        s.AddObjectCallback = (t, s) =>
        {
            this.ModelAssetElement.IsDestroy || this._ar.AddEntityAsset(e, t)
        }, !0
    }
    Clear()
    {
        this.jEe = -1;
        this.ValueMapping.clear();
        this.IndexMapping.clear();
        this.AssetMap.clear();
        this._ar?.Clear()
    }
}(exports.ModelAssetBulletManager = ModelAssetBulletManager).pBu = Stats_1.Stat.Create("Preload.AddStat1.NewObject");
class ModelAssetElement
{
    constructor()
    {
        this.Promise = void 0;
        this.MainAsset = new AssetElement(void 0);
        this.SkillAssetManager = new ModelAssetSkillManager(this);
        this.BulletAssetManager = new ModelAssetBulletManager(this);
        this.Callbacks = void 0;
        this.IsDestroy = !1;
        this.LoadPriority = 101;
        this.uar = 0;
        this.mar = void 0
    }
    get LoadState()
    {
        return this.uar
    }
    set LoadState(t)
    {
        this.uar = t
    }
    get BlueprintClassPath()
    {
        return this.mar
    }
    set BlueprintClassPath(t)
    {
        this.mar = t
    }
    AddCallback(t)
    {
        t && (this.Callbacks || (this.Callbacks = new Array); this.Callbacks.push(t))
    }
    DoCallback(t)
    {
        if (this.Callbacks?.length)
        {
            for (const s of this.Callbacks) s(t);
            this.Callbacks = void 0
        }
    }
    ClearCallback()
    {
        this.Callbacks = void 0
    }
    Clear()
    {
        this.IsDestroy = !0;
        this.Callbacks && this.DoCallback(4);
        this.SkillAssetManager.Clear();
        this.BulletAssetManager.Clear();
        this.Callbacks = void 0
    }
    PrintDebugInfo()
    {}
}
exports.ModelAssetElement = ModelAssetElement;
class PlotAssetExtra
{
    constructor(t)
    {
        this.PlotId = t;
        this.VideoPath = void 0;
        this.QteIds = []
    }
}
exports.PlotAssetExtra = PlotAssetExtra;
class PlotUiAsset
{
    constructor(t, s, e)
    {
        this.FlowListName = t;
        this.B2o = s;
        this.tRl = e;
        this.lkp = !1;
        this._kp = !1;
        this.pgS = !1;
        this.vgS = !1;
        this.ygS = !1;
        this.TBt = void 0;
        this.lxp = new Set;
        this.TBt = new CustomPromise_1.CustomPromise
    }
    Cancel(t)
    {
        this.pgS || (this.pgS = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Preload", 75, "[预加载][Plot] 剧情ui预加载任务中断", ["Plot", `${this.FlowListName},${this.B2o},` + this.tRl], ["Reason", t], ["IsLoading";
this.IsLoading()]); t = this.IsLoading(); this.SgS(), t && (this.lkp = !1; this.TBt?.SetResult()))
    }
    SgS()
    {
        this.vgS && !(this.vgS = !1) !== ModelManager_1.ModelManager.PlotModel?.IsInPlot && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Preload", 75, "[预加载][Plot] 预加载中断，关闭提前打开的剧情界面", ["Plot", `${this.FlowListName},${this.B2o},` + this.tRl]), ControllerHolder_1.ControllerHolder.PlotController?.PlotViewManager.ClosePlotView());
        this.ygS && (this.ygS = !1, ControllerHolder_1.ControllerHolder.CommonQteController?.ClearPreloadQteRes())
    }
    IsLoading()
    {
        return this.lkp && !this._kp
    }
    IsFinished()
    {
        return this._kp
    }
    HasPreloadQte(t)
    {
        for (const s of t)
            if (!this.lxp.has(s)) return !1;
        return !0
    }
    async WaitForLoadAsync()
    {
        this._kp || this.TBt && await this.TBt.Promise
    }
    Clear()
    {
        this.lkp = !1;
        this._kp = !1;
        this.vgS = !1;
        this.ygS = !1;
        this.lxp.clear()
    }
    async LoadAsync()
    {
        if (!this.lkp)
        {
            this.lkp = !0;
            var i = this.FlowListName;
            r = this.B2o;
            o = this.tRl;
            h = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(i, r, o);
            if (h)
            {
                let t = !1;
                const n = [];
                var a, l;
                i = i + `,${r},` + o;
                const d = new PlotAssetExtra(i);
                let s = void 0;
                e = !0;
                for (const c of h) e && "SetPlotMode" === c.Name && (a = c.Params; s = ModelManager_1.ModelManager.PlotModel.PlotConfig.GetPlotViewNameByMode(a); t = !0);
                e = !1, "ShowTalk" === c.Name && ((l = (a = c.Params).SequenceDataAsset) && n.push(l), a.TalkItems.forEach(t =>
                {
                    "QTE" === t.Type && d.QteIds.push(t.QteId)
                }); t = !0);
                if (t)
                    if (s)
                    {
                        r = [];
                        const u = new CustomPromise_1.CustomPromise;
                        g = new Array;
                        if (ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.OpenPlotView(s; t =>
                            {
                                if (t)
                                    if (this.vgS = !0; this.pgS) u.SetResult();
                                    else
                                    {
                                        let e = n.length;
                                        if (0 === e) u.SetResult();
                                        else
                                            for (const s of n) ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.GetAsset(s, UE.BP_SequenceData_C; t =>
                                            {
                                                if (t?.GeneratedData?.PreloadUiArray)
                                                    for (const s of (0, ObjectUtils_1.ueArrayToArray)(t.GeneratedData.PreloadUiArray)) g.push(s);
                                                0 == --e && u.SetResult()
                                            })
                                    }
                                else u.SetResult()
                            },
                            {
                                DisableAnim: !0
                            }), await u.Promise; this.pgS) this.SgS();
                        else if (0 < d.QteIds.length && (this.ygS = !0, r.push(ControllerHolder_1.ControllerHolder.CommonQteController.PreloadQteRes(d.QteIds))), r.push(ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.RunWithPlotSubtitleView("PreloadPlotUiAsset", async t =>
                            {
                                await t.PrePreloadOpenBackgroundUi(g)
                            })), await Promise.all(r); this.pgS) this.SgS();
                        else
                        {
                            for (const A of d.QteIds) this.lxp.add(A);
                            this.lkp = !1;
                            this._kp = !0;
                            this.TBt.SetResult()
                        }
                    }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Preload", 75, "[预加载][Plot] 不支持ui预加载的PlotMode", ["Plot", i]);
                this.lkp = !1;
                this._kp = !0;
                this.TBt.SetResult();
                else this.lkp = !1;
                this._kp = !0;
                this.TBt.SetResult()
            }
            else this.lkp = !1;
            this._kp = !0;
            this.TBt.SetResult()
        }
    }
}
exports.PlotUiAsset = PlotUiAsset;
class PlotUiAssetManager
{
    constructor()
    {
        this.ukp = new Map;
        this.lPv = new Set;
        this.wFy = () =>
        {
            var t = [];
            for (const s of this.lPv) t.push(this.PreloadPlotUiAsset(...s.split(","))), Log_1.Log.CheckInfo() && Log_1.Log.Info("Preload", 75, "[预加载][Plot] 场景加载完成，重启挂起的剧情预加载任务", ["PlotId", s]);
            this.lPv.clear(), Promise.all(t)
        }
    }
    Init()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RestartHangingPreloadTask; this.wFy)
    }
    GetPlotUiAsset(t)
    {
        return this.ukp.get(t)
    }
    Clear()
    {
        for (var [, t] of this.ukp) t.Cancel("ManagerClear");
        this.ukp.clear();
        this.lPv.clear(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RestartHangingPreloadTask; this.wFy)
    }
    async PreloadPlotUiAsset(t, s, e)
    {
        var i;
        r = t + `,${s},` + e;
        1 < ModelManager_1.ModelManager.GameModeModel.LoadingPhase ? (this.lPv.add(r), Log_1.Log.CheckInfo() && Log_1.Log.Info("Preload", 75, "[预加载][Plot] 当前正在加载场景，剧情预加载任务挂起", ["PlotId", r])) : (i = this.ukp.get(r)) ? await i.WaitForLoadAsync() : (i = new PlotUiAsset(t, s, e); this.ukp.set(r, i), await i.LoadAsync())
    }
    RemovePlotUiAsset(t)
    {
        for (var [s, e] of this.ukp)
            if (s === t)
            {
                e.IsLoading() ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Preload", 75, "[预加载][Plot] PlotUiAsset被移除时尚未加载完毕，取消预加载任务", ["PlotId", t]), e.Cancel("RemoveWhileLoading")) : e.Clear();
                this.ukp.delete(s);
                break
            } ControllerHolder_1.ControllerHolder.CommonQteController.ClearPreloadQteRes()
    }
    async WaitForPlotUiAsset(t)
    {
        t = this.ukp.get(t);
        t && await t.WaitForLoadAsync()
    }
    IsLoading(t)
    {
        t = this.ukp.get(t);
        return !!t && t.IsLoading()
    }
    IsHanging(t)
    {
        return this.lPv.has(t)
    }
    HasPreloadQte(t)
    {
        for (const s of this.ukp.values())
            if (s.HasPreloadQte(t)) return !0;
        return !1
    }
    CancelHangingTask(t)
    {
        this.IsHanging(t) && (this.lPv.delete(t), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Preload", 75, "[预加载][Plot] 挂起的剧情预加载任务取消", ["PlotId", t])
    }
}
exports.PlotUiAssetManager = PlotUiAssetManager;
class PlotAssetManager
{
    constructor()
    {
        this.LoadStateMap = new Map;
        this.Sy1 = new Map;
        this.iI1 = new Map;
        this.rI1 = 1;
        this.Mfe = void 0;
        this.IdPendingMap = new Map;
        this.PendingList = new PriorityQueue_1.PriorityQueue((t, s) => s.Priority - t.Priority);
        this.hxp = new Map;
        this.VideoViewActor = void 0;
        this.$Ep = new Set;
        this.lxp = new Set;
        this.oI1 = (t, s) =>
        {
            var e;
            this.iI1.has(s) ? (e = this.iI1.get(s); this.Mfe.AddEntityAsset(e, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Preload", 27, "[预加载][Plot] 加载完毕，持有引用", ["key", e], ["path", s])) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Preload", 27, "[预加载][Plot] 加载完成时剧情已移除", ["path", s])
        }
    }
    Init()
    {
        this.Mfe = UE.NewObject(UE.HoldPreloadObject.StaticClass(), GlobalData_1.GlobalData.GameInstance)
    }
    CheckCanLoad(t, s)
    {
        return 100 < s || 0 === this.LoadStateMap.size
    }
    AddPending(t, s)
    {
        var e;
        this.Sy1.has(t) || (this.IdPendingMap.has(t) ? ((e = this.IdPendingMap.get(t)).Priority = s; this.PendingList.Update(e)) : (this.IdPendingMap.set(t; e = {
            Id: t,
            Priority: s
        }); this.PendingList.Push(e)))
    }
    RemovePending(t)
    {
        this.IdPendingMap.has(t) && (this.PendingList.Remove(this.IdPendingMap.get(t)); this.IdPendingMap.delete(t))
    }
    CheckAndGetPendingPreload()
    {
        var t;
        if (0 !== this.PendingList.Size) return t = this.PendingList.Top;
        this.CheckCanLoad(t.Id, t.Priority) ? (this.IdPendingMap.delete(t.Id); this.PendingList.Pop()) : void 0
    }
    AddPlotAssetElement(t)
    {
        var s;
        if (!this.Sy1.has(t)) return (s = new AssetElement(void 0)).AddObjectCallback = this.oI1;
        this.Sy1.set(t, s), s;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Preload", 27, "[预加载][Plot] 剧情预加载重复", ["id", t])
    }
    RemovePlotAssetElement(t)
    {
        if (!this.Sy1.has(t)) return !1;
        var s = this.Sy1.get(t);
        s.LoadingSet.forEach(t =>
        {
            this.iI1.delete(t)
        }), s.LoadedSet.forEach(t =>
        {
            var s = this.iI1.get(t);
            this.Mfe.RemoveEntityAssets(s);
            this.iI1.delete(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Preload", 27, "[预加载][Plot] 卸载资源，移除引用", ["key", s])
        });
        this.Sy1.delete(t);
        const e = this.hxp.get(t);
        this.hxp.delete(t), e?.VideoPath && this.$Ep.delete(e.VideoPath);
        let i = !0;
        for (const e of this.hxp.values())
            if (e.VideoPath)
            {
                i = !1;
                break
            } return i && this.VideoViewActor && (UiActorPool_1.UiActorPool.RecycleAsync(this.VideoViewActor; this.VideoViewActor.Path); this.VideoViewActor = void 0), e?.QteIds.forEach(t =>
        {
            this.lxp.delete(t)
        }), ControllerHolder_1.ControllerHolder.CommonQteController.ClearPreloadQteRes(), !0
    }
    AddPath(t, s)
    {
        t.AddOther(s) && (t = this.rI1++; this.iI1.set(s, t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Preload", 27, "[预加载][Plot] 添加需要加载的资产", ["path", s])
    }
    RemoveAllPreload()
    {
        this.hxp.clear();
        this.lxp.clear(), ControllerHolder_1.ControllerHolder.CommonQteController.ClearPreloadQteRes();
        this.VideoViewActor?.Clear();
        this.VideoViewActor = void 0;
        this.PendingList.Clear();
        this.IdPendingMap.clear();
        this.Sy1.clear();
        this.iI1.clear();
        this.Mfe && this.Mfe.Clear(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Preload", 27, "[预加载][Plot] 清理所有预载剧情")
    }
    Clear()
    {
        this.RemoveAllPreload();
        this.Mfe = void 0
    }
    GetAsset(t, s, e)
    {
        var i = this.WEp(t, s);
        return i ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Preload", 27, "[预加载][Plot] 加载完成的资产", ["path", t]), e(i, t), ResourceSystem_1.ResourceSystem.InvalidId) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Preload", 27, "[预加载][Plot] 需要加载的资产", ["path", t]), ResourceSystem_1.ResourceSystem.LoadAsync(t, s, e))
    }
    WEp(t, s)
    {
        if (this.iI1.has(t))
        {
            t = this.iI1.get(t);
            t = this.Mfe.EntityAssetMap.Get(t);
            if (t && 0 < t.Assets.Num()) return t.Assets.Get(0)
        }
    }
    GetAllLoadedAssets(t)
    {
        var s;
        e = [];
        t = this.Sy1.get(t);
        if (t)
            for (const i of t.LoadedSet)
            {
                const t = this.iI1.get(i);
                t && (s = this.Mfe?.EntityAssetMap.Get(t)) && 0 < s.Assets.Num() && e.push(s.Assets.Get(0))
            }
        return e
    }
    async LoadExtraAsset(t)
    {
        this.hxp.set(t.PlotId, t);
        let s = !0;
        return t.VideoPath && (s = await this.LoadVideoViewAsync(t.VideoPath)) && this.$Ep.add(t.VideoPath), s
    }
    static TryGetComponentByIndex(s, e, i)
    {
        if (s)
        {
            let t = LguiUtil_1.LguiUtil.GetComponentsRegistry(s);
            if (t || !(s = LguiUtil_1.LguiUtil.GetChildActorByHierarchyIndex(s, 0)) || (t = LguiUtil_1.LguiUtil.GetComponentsRegistry(s)) || (s = LguiUtil_1.LguiUtil.GetChildActorByHierarchyIndex(s, 0)) && (t = LguiUtil_1.LguiUtil.GetComponentsRegistry(s)), t) return t.Components.Get(e)?.GetComponentByClass(i.StaticClass())
        }
    }
    async LoadVideoViewAsync(t)
    {
        if (this.VideoViewActor) return Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 27, "[预加载][Plot] 不支持重复预加载视频", ["视频路径", t]), !1;
        var s = UiConfig_1.UiConfig.TryGetViewInfo("VideoView").UiPath;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Preload", 27, "[预加载][Plot] 预加载VideoView - 开始");
        this.VideoViewActor = await UiActorPool_1.UiActorPool.GetAsync(s, void 0, "UiActorPool"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Preload", 27, "[预加载][Plot] 预加载VideoView - 结束", ["result", void 0 !== this.VideoViewActor]);
        var s = PlotAssetManager.TryGetComponentByIndex(this.VideoViewActor?.Actor, 0, UE.UIButtonComponent).GetOwner().GetComponentByClass(UE.UITexture.StaticClass()).GetTexture().GetMediaPlayer();
        e = this.WEp(t, UE.MediaSource);
        return e ? (s.PlayOnOpen = !1, !!s.OpenSource(e) || (Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 27, "[预加载][Plot] 打开视频失败", ["视频路径", t]), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 27, "[预加载][Plot] 获取视频资源失败", ["视频路径", t]), !1)
    }
    async OpenVideoViewAsync(t)
    {
        this.VideoViewActor && (UiActorPool_1.UiActorPool.RecycleAsync(this.VideoViewActor; this.VideoViewActor.Path); this.VideoViewActor = void 0);
        const e = new CustomPromise_1.CustomPromise;
        return UiManager_1.UiManager.OpenViewByPlot("VideoView", t, (t, s) =>
        {
            e.SetResult(t ? s : void 0)
        }), e.Promise
    }
    HasPreloadVideo(t)
    {
        return this.$Ep.has(t)
    }
    HasPreloadQte(t)
    {
        for (const s of t)
            if (!this.lxp.has(s)) return !1;
        return !0
    }
    DebugLog()
    {
        if (Macro_1.NOT_SHIPPING_ENVIRONMENT)
        {
            let r = "\n[预加载][Plot] 剧情预加载资源如下：\n";
            var t = this.Mfe.EntityAssetMap;
            MapUtils_1.MapUtils.ForEach(t, (t, s) =>
            {
                var e = s.Assets.Num();
                r += `  ${t}:
`;
                for (let t = 0; t < e; t++)
                {
                    var i = s.Assets.Get(t);
                    r += `      Name:${i.GetName()};
 IsValid:${i.IsValid()}
`
                }
            }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Preload", 27, r)
        }
    }
}
exports.PlotAssetManager = PlotAssetManager;
class PbPreloadAssetElement extends AssetElement
{
    constructor(t)
    {
        super(void 0);
        this.PbDataId = void 0;
        this.PbDataId = t
    }
    get GetPbDataId()
    {
        return this.PbDataId
    }
    get v71()
    {
        return -(this.PbDataId ?? 0)
    }
    AddObject(t, s)
    {
        return !!super.AddObject(t, s) && (ModelManager_1.ModelManager.PreloadModelNew.HoldPreloadObject.AddEntityAsset(this.v71, s), !0)
    }
}
exports.PbPreloadAssetElement = PbPreloadAssetElement;
class AssetElementBundleBase
{
    constructor()
    {
        this.Promise = void 0;
        this.Callbacks = void 0;
        this.LoadPriority = 100;
        this.LoadStateInternal = 0;
        this.IsDestroy = !1
    }
    get LoadState()
    {
        return this.LoadStateInternal
    }
    set LoadState(t)
    {
        this.LoadStateInternal = t
    }
    AddCallback(t)
    {
        t && (this.Callbacks || (this.Callbacks = new Array); this.Callbacks.push(t))
    }
    DoCallback(t)
    {
        if (this.Callbacks?.length)
        {
            for (const s of this.Callbacks) s(t);
            this.Callbacks = void 0
        }
    }
    ClearCallback()
    {
        this.Callbacks = void 0
    }
    Clear()
    {
        this.Callbacks && this.DoCallback(4);
        this.Callbacks = void 0;
        this.IsDestroy = !0
    }
    PrintDebugInfo()
    {}
}
class PbEntityAssetElement extends AssetElementBundleBase
{
    constructor(t)
    {
        super();
        this.PbDataId = void 0;
        this.Promise = void 0;
        this.MainAsset = void 0;
        this.FightAssetManager = new FightAssetManager(this);
        this.car = !1;
        this.mar = void 0;
        this.PbDataId = t;
        this.LoadPriority = 101;
        this.MainAsset = new PbPreloadAssetElement(t)
    }
    get CollectMinorAsset()
    {
        return this.car
    }
    set CollectMinorAsset(t)
    {
        this.car = t
    }
    get BlueprintClassPath()
    {
        return this.mar
    }
    set BlueprintClassPath(t)
    {
        this.mar = t
    }
    get v71()
    {
        return -(this.PbDataId ?? 0)
    }
    Clear()
    {
        super.Clear(), ModelManager_1.ModelManager.PreloadModelNew.HoldPreloadObject.RemoveEntityAssets(this.v71);
        this.FightAssetManager.Clear();
        this.mar = void 0;
        this.car = !1;
        this.Callbacks && this.DoCallback(4);
        this.Callbacks = void 0;
        this.IsDestroy = !0
    }
}
exports.PbEntityAssetElement = PbEntityAssetElement;
//# sourceMappingURL=PreloadDefine.js.map
