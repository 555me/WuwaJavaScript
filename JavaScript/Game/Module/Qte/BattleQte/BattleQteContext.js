"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BattleQteContext = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
BattleQteCustomAction_1 = require("./BattleQteCustomAction");
TARGET_QTE_SOURCER = 0;
TARGET_PLAYER_SELF = 1;
class BattleQteContext
{

    constructor()
    {

        this.BattleQteHandleId = -1;
        this.BattleQteId = 0;
        this.CommonQteHandleId = -1;
        this.CommonQteId = 0;
        this.BattleQteSource = void 0;
        this.MessageId = void 0;
        this.EntityHandle = void 0
    }
    QteSuccess()
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "战斗Qte触发成功", ["BattleQteHandleId";
this.BattleQteHandleId], ["BattleQteId";
this.BattleQteId]);
        this.kUe(!0)
    }
    QteFail()
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "战斗Qte触发失败", ["BattleQteHandleId";
this.BattleQteHandleId], ["BattleQteId";
this.BattleQteId]);
        this.kUe(!1)
    }
    kUe(t)
    {

        var e;
        o = ModelManager_1.ModelManager.BattleQteModel?.GetBattleQteConfig(this.BattleQteId);
        o && (e = this.EntityHandle?.Entity; t = t ? o.SuccessActions : o.FailActions; o = `HandleId:${

this.BattleQteHandleId
} BattleQteId:` + this.BattleQteId, BattleQteContext.HandleActionTest(t, e; this.MessageId, o))
    }
    static HandleActionTest(e, t, o, a)
    {

        var r = t;
        i = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
        let s = void 0;
        for (let t = 0; t < e.Num(); t++)
        {

            var l = e.Get(t);
            (s = l.Target === TARGET_QTE_SOURCER ? r : l.Target === TARGET_PLAYER_SELF ? i : void 0) ? this.jUe(s, l, o, a): Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "战斗Qte行为执行失败, 目标配置错误", ["ActionIndex", t], ["Target", l.Target], ["", a])
        }
    }
    static jUe(a, t, r, i)
    {

        if (r)
        {

            var s = a.GetComponent(220);
            let e = !0;
            o = void 0;
            if (s)
            {

                var l = t.TagConditions;
                n = l.Num();
                for (let t = 0; t < n; t++)
                {

                    var d = l.Get(t);
                    if (!s.HasTag(d.TagId))
                    {

                        e = !1;
                        o = d;
                        break
                    }
                }
            }
            if (s && e)
            {

                Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "战斗Qte行为开始执行", ["", i], ["MessageId", r]);
                var _ = t.AddTags;
                Q = _.Num();
                for (let t = 0; t < Q; t++) s.AddTag(_.Get(t).TagId);
                var v = t.RemoveTags;
                g = v.Num();
                for (let t = 0; t < g; t++) s.RemoveTag(v.Get(t).TagId);
                let e = void 0;
                var m = t.AddBuffs;
                c = m.Num();
                if (0 < c && (e = e ?? a.GetComponent(187)))
                    for (let t = 0; t < c; t++)
                    {

                        var C = Number(m.Get(t));
                        e.AddBuff(C,
                        {

                            InstigatorId: e.CreatureDataId,
                            Reason: "战斗Qte结束时添加buff",
                            PreMessageId: r
                        })
                    }
                var h = t.RemoveBuffs;
                u = h.Num();
                if (0 < u && (e = e ?? a.GetComponent(187)))
                    for (let t = 0; t < u; t++)
                    {

                        var f = Number(h.Get(t));
                        e.RemoveBuff(f, -1, "战斗Qte结束时移除buff", r)
                    }
                var L = t.AddBullets;
                A = L.Num();
                for (let t = 0; t < A; t++)
                {

                    var I = Number(L.Get(t));
                    ControllerHolder_1.ControllerHolder.BulletController.CreateBulletCustomTarget(a, I.toString(), void 0,
                    {}, r)
                }
                var M;
                B = t.UseSkillId;
                T = (B && (M = a.GetComponent(45)) && (-1 !== t.ChangeMainSkillPriority && (T = M?.CurrentSkill) && 3 !== T.SkillInfo?.SkillGenre && M.SetSkillPriority(T.SkillId, t.ChangeMainSkillPriority), M.BeginSkill(B,
                {

                    Reason: "BattleQteContext.HandleActionInternal"
                })), t.CustomAction);
                if (0 < T) switch (T)
                {

                    case 1:
                        (0, BattleQteCustomAction_1.battleQteChangeRole)();
                        break;
                    case 2:
                        var E = Number(t.CustomActionParam);
                        E && (0, BattleQteCustomAction_1.battleQteChangeRole)(E)
                }
            }
            else Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "战斗Qte行为执行失败, tag条件不满足", ["", i], ["TagName", o?.TagName])
        }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "战斗Qte执行行为失败, 上下文Id不合法", ["MessageId", r], ["", i])
    }
}
exports.BattleQteContext = BattleQteContext;
//# sourceMappingURL=BattleQteContext.js.map
