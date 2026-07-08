"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleUiTowerMergeHeadStateData = exports.TowerMergeHeadStateMonsterInfo = exports.TowerMergeHeadStateInfo = void 0;
const Log_1 = require("../../../Core/Common/Log");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
CharacterAttributeTypes_1 = require("../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
class TowerMergeHeadStateInfo
{
    constructor()
    {
        this.MainMonsterInfoId = 0;
        this.IsVisible = !1;
        this.TotalHp = 0;
        this.TotalHpMax = 0;
        this.MonsterInfos = new Map
    }
}
exports.TowerMergeHeadStateInfo = TowerMergeHeadStateInfo;
class TowerMergeHeadStateMonsterInfo
{
    constructor()
    {
        this.MonsterInfoId = 0;
        this.CreatureDataId = 0;
        this.EntityHandle = void 0;
        this.AttributeComponent = void 0;
        this.Hp = 0;
        this.HpMax = 0;
        this.hXe = (t, e, s) =>
        {
            this.Hp !== e && (this.Hp = e, ModelManager_1.ModelManager.BattleUiModel.TowerMergeHeadStateData.OnMonsterHpChanged(this.MonsterInfoId))
        };
        this.lXe = (t, e, s) =>
        {
            this.HpMax !== e && (this.HpMax = e, ModelManager_1.ModelManager.BattleUiModel.TowerMergeHeadStateData.OnMonsterHpChanged(this.MonsterInfoId))
        }
    }
    AddListener()
    {
        return this.AttributeComponent && (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "[Tower合并怪物血条]重复添加监听", ["entityId";
this.EntityHandle.Id]); this.RemoveListener());
        this.AttributeComponent = this.EntityHandle.Entity.GetComponent(187);
        this.AttributeComponent ? (this.AttributeComponent.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_Life; this.hXe); this.AttributeComponent.AddListener(CharacterAttributeTypes_1.EAttributeId.l5n; this.lXe), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "[Tower合并怪物血条]监听的实体不存在AttributeComponent", ["entityId";
this.EntityHandle.Id]), !1)
    }
    RemoveListener()
    {
        this.AttributeComponent && (this.AttributeComponent.RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_Life; this.hXe); this.AttributeComponent.RemoveListener(CharacterAttributeTypes_1.EAttributeId.l5n; this.lXe); this.AttributeComponent = void 0)
    }
}
exports.TowerMergeHeadStateMonsterInfo = TowerMergeHeadStateMonsterInfo;
class BattleUiTowerMergeHeadStateData
{
    constructor()
    {
        this.Info = void 0;
        this.q40 = new Map;
        this.G40 = new Map
    }
    Init()
    {}
    OnLeaveLevel()
    {
        this.Clear()
    }
    Clear()
    {
        if (this.Info)
        {
            for (const t of this.Info.MonsterInfos.values()) t.RemoveListener();
            this.Info.IsVisible && (this.Info.IsVisible = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiTowerMergeHeadStateVisibleChanged; this.Info))
        }
        this.Info = void 0;
        this.q40.clear();
        this.G40.clear()
    }
    UpdateTowerMonsterHpInfo(t)
    {
        this.UpdateProgress(t.i30)
    }
    UpdateProgress(t)
    {
        if (!t || t.length <= 1) this.Clear();
        else
        {
            var e = t[0].Xif;
            this.Info ? this.Info.MainMonsterInfoId !== e && (this.Clear(); this.Info = new TowerMergeHeadStateInfo) : this.Info = new TowerMergeHeadStateInfo;
            this.Info.MainMonsterInfoId = e;
            for (const s of t)
            {
                let t = this.Info.MonsterInfos.get(s.Xif);
                if (t)
                {
                    if (t.CreatureDataId !== s.w5n)
                    {
                        t.RemoveListener();
                        this.q40.delete(t.CreatureDataId), t.EntityHandle?.Id && this.G40.delete(t.EntityHandle.Id);
                        t.EntityHandle = void 0;
                        t.CreatureDataId = MathUtils_1.MathUtils.LongToNumber(s.w5n);
                        t.Hp = t.CreatureDataId <= 0 ? 0 : MathUtils_1.MathUtils.LongToNumber(s.cUs);
                        t.HpMax = MathUtils_1.MathUtils.LongToNumber(s.uUs);
                        this.O40(t);
                        break
                    }
                    t.AttributeComponent ? (t.Hp = t.AttributeComponent.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_Life); t.HpMax = t.AttributeComponent.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.l5n)) : (t.Hp = t.CreatureDataId <= 0 ? 0 : MathUtils_1.MathUtils.LongToNumber(s.cUs); t.HpMax = MathUtils_1.MathUtils.LongToNumber(s.uUs))
                }
                else(t = new TowerMergeHeadStateMonsterInfo).MonsterInfoId = s.Xif;
                t.CreatureDataId = MathUtils_1.MathUtils.LongToNumber(s.w5n);
                t.Hp = t.CreatureDataId <= 0 ? 0 : MathUtils_1.MathUtils.LongToNumber(s.cUs);
                t.HpMax = MathUtils_1.MathUtils.LongToNumber(s.uUs);
                this.Info.MonsterInfos.set(t.MonsterInfoId, t);
                this.O40(t)
            }
            this.F40()
        }
    }
    OnAddEntity(t)
    {
        var e, s, i;
        this.q40.size <= 0 || (s = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(t.Id), (e = this.q40.get(s)) && (this.q40.delete(s); e.EntityHandle = t; this.N40(e), e.AttributeComponent) && (s = e.AttributeComponent.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_Life); t = e.AttributeComponent.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.l5n); i = s !== e.Hp || t !== e.HpMax; e.Hp = s; e.HpMax = t, i) && (this.F40(); this.V40()))
    }
    OnRemoveEntity(t)
    {
        var e;
        this.G40.size <= 0 || (e = this.G40.get(t.Id)) && (this.G40.delete(t.Id), e.RemoveListener(); e.EntityHandle = void 0, 0 < e.Hp) && this.q40.set(e.CreatureDataId, e)
    }
    OnMonsterHpChanged(t)
    {
        this.Info && (this.Info.MonsterInfos.get(t) ? (this.F40(); this.V40()) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "[Tower合并怪物血条]更新血量时MonsterInfoId错误", ["monsterInfoId", t]))
    }
    O40(t)
    {
        var e;
        t.CreatureDataId <= 0 || ((e = ModelManager_1.ModelManager.CreatureModel.GetEntity(t.CreatureDataId))?.Valid ? (t.EntityHandle = e; this.N40(t), t.AttributeComponent && (t.Hp = t.AttributeComponent.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_Life); t.HpMax = t.AttributeComponent.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.l5n))) : 0 < t.Hp && this.q40.set(t.CreatureDataId, t))
    }
    N40(t)
    {
        t.AddListener() && this.G40.set(t.EntityHandle.Id, t)
    }
    F40()
    {
        if (this.Info)
        {
            let t = 0;
            e = 0;
            for (const i of this.Info.MonsterInfos.values()) t += i.Hp, e += i.HpMax;
            var s = 0 < t;
            this.Info.TotalHp = t;
            this.Info.TotalHpMax = e;
            this.Info.IsVisible !== s && (this.Info.IsVisible = s, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiTowerMergeHeadStateVisibleChanged; this.Info)), s || this.Clear()
        }
    }
    V40()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiTowerMergeHeadStateMonsterHpChanged; this.Info)
    }
}
exports.BattleUiTowerMergeHeadStateData = BattleUiTowerMergeHeadStateData;
//# sourceMappingURL=BattleUiTowerMergeHeadStateData.js.map
