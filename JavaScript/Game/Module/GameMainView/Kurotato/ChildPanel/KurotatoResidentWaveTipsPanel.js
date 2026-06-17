"use strict";
Object.defineProperty(exports, "__esModule", { value: !0 }), exports.KurotatoResidentWaveTipsPanel = void 0;
const UE = require("ue"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    KurotatoWavePointItem_1 = require("../ChildItem/KurotatoWavePointItem"),
    WAVE_POINT_COUNT = 12,
    WAVE_POINT_CENTER_INDEX = 6,
    WAVE_POINT_MOVE_SPEED = .25;
class KurotatoResidentWaveTipsPanel extends UiPanelBase_1.UiPanelBase { constructor() { super(...arguments), this.$pt =
                    void 0, this.Ybd = new Array(WAVE_POINT_COUNT), this.eRd = 0, this._fe = !1, this.Zbd = 0, this
                    .tHd = !1, this.$An = e => { "MoveLeft" === e && (this._fe = !0, this.Zbd = this.eRd) }, this.YNd =
                    (e, t) => { t = MathUtils_1.MathUtils.LongToNumber(t.oTs), e = (e ? MathUtils_1.MathUtils
                            .LongToNumber(e.oTs) : t) < t;
                        this.bl(e), e && this.$pt.PlayOrReplaySequenceByName("Move") }, this.Bhv = () => { this.bl(!
                        1) } } OnRegisterComponent() { this.ComponentRegisterInfos = [
                    [0, UE.UIText],
                    [1, UE.UIText],
                    [2, UE.UIItem],
                    [3, UE.UIItem],
                    [4, UE.UIItem]
                ] } async OnBeforeStartAsync() { await super.OnBeforeStartAsync(); var t = new KurotatoWavePointItem_1
                    .KurotatoWavePointItem,
                    i = (await (this.Ybd[0] = t)
                        .CreateByActorAsync(this.GetItem(3)
                            .GetOwner()), this.eRd = t.GetRootItem()
                        .GetWidth(), this.GetItem(2)),
                    s = []; for (let e = 1; e < WAVE_POINT_COUNT; e++) { var r = new KurotatoWavePointItem_1
                        .KurotatoWavePointItem;
                    this.Ybd[e] = r, s.push(r.CreateByActorAsync(LguiUtil_1.LguiUtil.CopyItem(t.GetRootItem(), i)
                        .GetOwner())) } await Promise.all(s) } OnStart() { this.$pt = new LevelSequencePlayer_1
                    .LevelSequencePlayer(this.GetRootItem()) } OnBeforeShow() { var e = ModelManager_1.ModelManager
                    .KurotatoModel.BattleData.BehaviorDelegate;
                e.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.Batch, this.YNd), e
                    .AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.MaxBatch, this.Bhv), EventSystem_1
                    .EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An), this.tHd = !0,
                    this.bl(!1) } OnBeforeHide() { var e = ModelManager_1.ModelManager.KurotatoModel.BattleData
                    .BehaviorDelegate;
                e.RemoveTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.Batch, this.YNd), e
                    .RemoveTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.MaxBatch, this.Bhv), EventSystem_1
                    .EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An), this
                    .tHd = !1, this._fe = !1 } ShowTips() { this.Show() } HideTips() { this.Hide() } OnTick(
            e) { if (this.tHd && this._fe) { let t = WAVE_POINT_MOVE_SPEED * e;
                    this.Zbd - t < 0 && (t = this.Zbd), this.Zbd -= t, this.Zbd <= 0 && (this._fe = !1); for (let
                            e = 0; e < WAVE_POINT_COUNT; e++) { var i = this.Ybd[e];
                        i.GetRootItem()
                            .SetAnchorOffsetX(i.GetRootItem()
                                .GetAnchorOffsetX() - t) } } } bl(e) { var t = ModelManager_1.ModelManager
                    .KurotatoModel,
                    i = t.GetIsEndlessWave(); if (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i ?
                        "SurvivorsCombat_EndlessMode" : "SurvivorsCombat_WavePeriod"), this.GetText(0)
                    .SetUIActive(!i), this.GetItem(2)
                    .SetUIActive(!i), !i) { const s = t.BattleData.GetBatch();
                    i = t.BattleData.GetMaxBatch(), t = (this.GetText(0)
                            .SetText(s + "/" + i), t.GetCurLevelId()), t = 1 === (ConfigManager_1.ConfigManager
                            .KurotatoConfig.GetWaveByLevelId(t) ?? [])
                        .find(e => e.Wave === s)
                        ?.WaveType;
                    this.GetItem(4)
                        .SetUIActive(t), this.khv(s, i, e) } } khv(e, t, i) { var s = e - 1,
                    r = Math.max(0, WAVE_POINT_CENTER_INDEX - s),
                    a = i ? 1 : 0; for (let e = 0; e < WAVE_POINT_COUNT; e++) { var n, _, o = this.Ybd[e]
                        .GetRootItem();
                    e < r ? o.SetUIActive(!1) : (n = e - r, _ = s - (WAVE_POINT_CENTER_INDEX - r) + n, o
                        .SetUIActive(_ < t), this.Ybd[e].SetLightVisible(_ <= s), o.SetAnchorOffsetX(this.eRd *
                            (r - WAVE_POINT_CENTER_INDEX + n + a))) } } } exports.KurotatoResidentWaveTipsPanel =
    KurotatoResidentWaveTipsPanel;
//# sourceMappingURL=KurotatoResidentWaveTipsPanel.js.map
