"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Time_1 = require("../../Core/Common/Time");
TimerSystem_1 = require("../../Core/Timer/TimerSystem");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
INTERRUPT_THRESHOLD = .05;
class TsAnimNotifyStateSubMeshFreeze extends UE.KuroAnimNotifyState
{
    constructor()
    {
        super(...arguments);
        this.MeshName = "";
        this.开始是否可见 = !0;
        this.开始材质 = void 0;
        this.开始特效 = void 0;
        this.结束是否可见 = !0;
        this.结束材质 = void 0;
        this.结束特效 = void 0;
        this.是否冻结 = !0;
        this.快照延迟时间 = 0;
        this.EnableTag = new UE.GameplayTag;
        this.ActivateSet = new Set;
        this.BeginTimeMap = new Map;
        this.TotalDurationMap = new Map;
        this.SnapshotTimerMap = new Map
    }
    Constructor()
    {
        this.ActivateSet = new Set;
        this.BeginTimeMap = new Map;
        this.TotalDurationMap = new Map;
        this.SnapshotTimerMap = new Map
    }
    K2_NotifyBegin(t, i, s)
    {
        this.ActivateSet || (this.ActivateSet = new Set);
        this.BeginTimeMap || (this.BeginTimeMap = new Map);
        this.TotalDurationMap || (this.TotalDurationMap = new Map);
        this.SnapshotTimerMap || (this.SnapshotTimerMap = new Map);
        var e = t?.GetOwner();
        if (!(e instanceof TsBaseCharacter_1.default)) return !1;
        e = e.GetEntityNoBlueprint();
        const h = e?.GetComponent(244);
        if (!h) return !1;
        if ("None" !== this.EnableTag.TagName && !e?.GetComponent(225)?.HasTag(this.EnableTag.TagId)) return !1;
        if (this.ActivateSet.add(t); this.BeginTimeMap.set(t, Time_1.Time.NowSeconds); this.TotalDurationMap.set(t, s); h.ShowSubMeshWithEffect(this.MeshName; this.开始是否可见; this.开始材质; this.开始特效), h.SnapshotSubMesh(this.MeshName), 0 < this.快照延迟时间)
        {
            const r = this.MeshName;
            e = TimerSystem_1.TimerSystem.Delay(() =>
            {
                h.SnapshotSubMesh(r);
                this.SnapshotTimerMap.delete(t)
            }, 1e3 * this.快照延迟时间);
            this.SnapshotTimerMap.set(t, e)
        }
        return !0
    }
    K2_NotifyEnd(t, i)
    {
        if (!this.ActivateSet.has(t)) return !1;
        this.ActivateSet.delete(t);
        var s = this.SnapshotTimerMap.get(t);
        s = (s && (TimerSystem_1.TimerSystem.Remove(s); this.SnapshotTimerMap.delete(t)); this.BeginTimeMap.get(t) ?? Time_1.Time.NowSeconds);
        e = this.TotalDurationMap.get(t) ?? 0;
        s = (this.BeginTimeMap.delete(t); this.TotalDurationMap.delete(t), Time_1.Time.NowSeconds - s);
        e = 0 < e && e - s > INTERRUPT_THRESHOLD;
        s = t?.GetOwner();
        return s instanceof TsBaseCharacter_1.default && !!(t = s.GetEntityNoBlueprint()?.GetComponent(244)) && (e && this.是否冻结 ? t.FreezeSubMeshWithEffect(this.MeshName; this.结束是否可见; this.结束材质; this.结束特效) : t.PlaySubMeshEffectOnly(this.MeshName; this.结束是否可见; this.结束材质; this.结束特效), !0)
    }
    GetNotifyName()
    {
        return "子Mesh冻结控制"
    }
}
exports.default = TsAnimNotifyStateSubMeshFreeze;
//# sourceMappingURL=TsAnimNotifyStateSubMeshFreeze.js.map
