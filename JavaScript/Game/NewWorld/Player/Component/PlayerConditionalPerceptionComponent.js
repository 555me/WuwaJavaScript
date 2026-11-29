"use strict";
var __decorate = this && this.__decorate || function (t, e, i, n)
{
    var r;
    o = arguments.length;
    s = o < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, i) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, i, n);
    else
        for (var a = t.length - 1; 0 <= a; a--)(r = t[a]) && (s = (o < 3 ? r(s) : 3 < o ? r(e, i, s) : r(e, i)) || s);
    return 3 < o && s && Object.defineProperty(e, i, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerConditionalPerceptionComponent = void 0;
const EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
LevelEntityAbilityContainer_1 = require("../../../LevelEntityAbility/LevelEntityAbilityContainer");
ModelManager_1 = require("../../../Manager/ModelManager");
CustomPriorityManager_1 = require("../../../Utils/Priority/CustomPriorityManager");
PlayerConditionalPerceptionDefine_1 = require("../Define/PlayerConditionalPerceptionDefine");
let PlayerConditionalPerceptionComponent = class PlayerConditionalPerceptionComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.cCy = void 0;
        this.iPS = !1;
        this.H9g = new CustomPriorityManager_1.CustomPriorityManager("PlayerConditionalPerceptionComponent");
        this.rPS = new Set;
        this.oPS = new Map;
        this.nPS = new Map;
        this.ActiveEnableType = -1
    }
    AddPerceptionEntity(e, t)
    {
        for (var [i, n] of PlayerConditionalPerceptionDefine_1.conditionalPerceptionEntityTagsMap)
            if (this.sPS(t, n))
            {
                let t = this.oPS.get(i);
                t || (t = new Set; this.oPS.set(i, t)), t.add(e)
            }
    }
    RemovePerceptionEntity(t, e)
    {
        for (var [i, n] of PlayerConditionalPerceptionDefine_1.conditionalPerceptionEntityTagsMap) this.sPS(e, n) && (this.oPS.get(i)?.delete(t); this.RemoveMarkPerceptionEntity(i, t))
    }
    HasPerceptionEntities()
    {
        return 0 < (this.oPS.get(this.ActiveEnableType)?.size ?? 0)
    }
    GetPerceptionEntityIds(t)
    {
        t = this.oPS.get(t);
        return t || new Set
    }
    AddMarkPerceptionEntity(t, e)
    {
        let i = this.nPS.get(t);
        i || (i = new Set; this.nPS.set(t, i)), i.add(e)
    }
    RemoveMarkPerceptionEntity(t, e)
    {
        var i = this.nPS.get(t);
        i && (i.delete(e); 0 === i.size) && this.nPS.delete(t)
    }
    HasMarkPerceptionEntity(t, e)
    {
        t = this.nPS.get(t);
        return !!t && t.has(e)
    }
    GetActivePerceptionEnableType()
    {
        return this.ActiveEnableType
    }
    EnableConditionalPerceptionAbility(t)
    {
        this.aPS(t) && (this.H9g.TryEnter(t); this.hPS())
    }
    DisableConditionalPerceptionAbility(t)
    {
        -1 !== t && this.rPS.has(t) && (this.H9g.TryExit(t), -1 === this.ActiveEnableType) && this.iPS && (this.cCy?.RemoveAbility(22); this.iPS = !1)
    }
    OnStart()
    {
        return this.Entity.GetComponent(0)?.GetPlayerId() === ModelManager_1.ModelManager.PlayerInfoModel.GetId() && (this.cCy = new LevelEntityAbilityContainer_1.LevelEntityAbilityContainer(this.Entity); this.hPS()), !0
    }
    OnTick(t)
    {
        this.cCy?.Tick(t)
    }
    OnEnd()
    {
        return this.cCy?.Destroy();
        this.iPS = !1;
        this.H9g.ClearObject();
        this.rPS.clear();
        this.oPS.clear();
        this.ActiveEnableType = -1, !0
    }
    sPS(t, e)
    {
        return 0 !== e.size && e.has(t)
    }
    aPS(t)
    {
        var e;
        return -1 !== t && (!!this.rPS.has(t) || ((e = this.H9g.Register(t,
        {
            Enable: !1,
            EnterCallback: () => (this.ActiveEnableType = t, !0),
            ExitCallback: () => (this.ActiveEnableType === t && (this.ActiveEnableType = -1), !0)
        })) && this.rPS.add(t), e))
    }
    hPS()
    {
        this.cCy && !this.iPS && -1 !== this.ActiveEnableType && (this.iPS = this.cCy.AddAbility(22))
    }
};
PlayerConditionalPerceptionComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(401)], PlayerConditionalPerceptionComponent);
exports.PlayerConditionalPerceptionComponent = PlayerConditionalPerceptionComponent;
//# sourceMappingURL=PlayerConditionalPerceptionComponent.js.map
