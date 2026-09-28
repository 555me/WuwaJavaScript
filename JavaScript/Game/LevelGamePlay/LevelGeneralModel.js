"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelGeneralModel = exports.LEVLE_CONDITION_DEBUG_KEY = void 0;
const ModelBase_1 = require("../../Core/Framework/ModelBase");
IUtil_1 = require("../../UniverseEditor/Interface/IUtil");
LevelEntityAbilityCenter_1 = require("../LevelEntityAbility/LevelEntityAbilityCenter");
ModelManager_1 = require("../Manager/ModelManager");
GuaranteeActionCenter_1 = require("./Guarantee/GuaranteeActionCenter");
LevelConditionCenter_1 = require("./LevelConditions/LevelConditionCenter");
LevelEventCenter_1 = require("./LevelEvents/LevelEventCenter");
LevelListenerCenter_1 = require("./LevelListeners/LevelListenerCenter");
SceneInteractPointManager_1 = require("./SceneInteract/SceneInteractPointManager");
SceneInteractSearchStrategyRegistry_1 = require("./SceneInteract/SearchStrategy/SceneInteractSearchStrategyRegistry");
exports.LEVLE_CONDITION_DEBUG_KEY = "LevelCondition";
class LevelGeneralModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.CreatureGenAddTagList = void 0;
        this.InteractionDebug = !1;
        this.KUe = void 0;
        this.uFd = new Map;
        this.gdc = -1
    }
    OnInit()
    {
        return this.CreatureGenAddTagList = new Map;
        this.InteractionDebug = !1;
        this.KUe = new Array, LevelEventCenter_1.LevelEventCenter.RegistEvents(), LevelConditionCenter_1.LevelConditionCenter.RegistConditions(), GuaranteeActionCenter_1.GuaranteeActionCenter.RegGuaranteeActions(), LevelListenerCenter_1.LevelListenerCenter.Init(), LevelEntityAbilityCenter_1.LevelEntityAbilityCenter.Init(), !0
    }
    OnClear()
    {
        return this.CreatureGenAddTagList = void 0;
        this.InteractionDebug = !1;
        this.KUe = void 0;
        this.uFd.clear(), LevelListenerCenter_1.LevelListenerCenter.Clear(), LevelEntityAbilityCenter_1.LevelEntityAbilityCenter.Clear(), SceneInteractPointManager_1.SceneInteractPointManager.Clear(), SceneInteractSearchStrategyRegistry_1.SceneInteractSearchStrategyRegistry.Clear(), !0
    }
    AddSceneGuaranteeActionInfo(e)
    {
        this.KUe.push(e)
    }
    PopSceneGuaranteeActionInfo(t)
    {
        var n = this.KUe;
        for (let e = n.length - 1; 0 <= e; e--)
        {
            var r = n[e];
            if (r.Name === t.Name && (0, IUtil_1.deepEquals)(r, t)) return n.splice(e, 1), r
        }
    }
    HasSceneGuaranteeActionInfo(t, n)
    {
        return 0 !== n && this.KUe.some(e => 1 === n ? e.Name === t.Name : e.Name === t.Name && (0, IUtil_1.deepEquals)(e, t))
    }
    RemoveSceneGuaranteeActionInfos()
    {
        var e = this.KUe;
        return this.KUe = new Array, e
    }
    MakeConditionGroupIncId()
    {
        return this.gdc += 1;
        this.gdc
    }
    AddEntityGuaranteeActionInfo(e, t)
    {
        e && (e = ModelManager_1.ModelManager.CharacterModel.GetHandle(e))?.Valid && (this.uFd.has(e) || this.uFd.set(e, new Array); this.uFd.get(e).push(t))
    }
    PopEntityGuaranteeActionInfo(e, t)
    {
        if (e)
        {
            var n = ModelManager_1.ModelManager.CharacterModel.GetHandle(e);
            if (n?.Valid && this.uFd.has(n))
            {
                var r = this.uFd.get(n);
                for (let e = r.length - 1; 0 <= e; e--)
                {
                    var i = r[e];
                    if (i.Name === t.Name) return r.splice(e, 1);
                    0 === r.length ? this.uFd.delete(n) : this.uFd.set(n, r), i
                }
            }
        }
    }
    HasEntityGuaranteeActionInfo(e, t, n)
    {
        return !!e && 0 !== n && !(!(e = ModelManager_1.ModelManager.CharacterModel.GetHandle(e))?.Valid || !this.uFd.has(e)) && this.uFd.get(e).some(e => 1 === n ? e.Name === t.Name : e.Name === t.Name && (0, IUtil_1.deepEquals)(e, t))
    }
    RemoveEntityGuaranteeActionInfos(t)
    {
        if (this.uFd.has(t))
        {
            let e = void 0;
            return t?.Valid && (e = this.uFd.get(t));
            this.uFd.delete(t), e
        }
    }
    GetEntityGuaranteeActionInfos()
    {
        return this.uFd
    }
    ClearEntityGuaranteeActionInfos()
    {
        this.uFd.clear()
    }
}
exports.LevelGeneralModel = LevelGeneralModel;
//# sourceMappingURL=LevelGeneralModel.js.map
