"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaBattleServerActionQueue = void 0;
const CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Queue_1 = require("../../../../../Core/Container/Queue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    PhantomArenaPassiveSkillTriggerLogic_1 = require("../SkillInteract/PhantomArenaPassiveSkillTriggerLogic");
class PhantomArenaBattleServerActionQueue {
    constructor(t) {
        this.Proxy = t, this.ActionQueue = new Queue_1.Queue, this.IsInAction = !1, this.IsInPause = !1, this
            .HandleActionPromise = void 0
    }
    PushFourTaskAction(a) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送4c任务,推送到行为队列中");
        this.AddActionQueue({
            ActionList: [async () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器4c任务行为开始");
                const t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData,
                    o = (t.AddFourCostCard(a), new CustomPromise_1.CustomPromise);
                ControllerHolder_1.ControllerHolder.PhantomArenaBattleController
                    .OpenPhantomArenaCoreCardView(() => {
                        t.CanShowFourCostView = !1, this.Proxy.OwnArea.HandArea.AddCard([t
                            .CoreCardId
                        ]), o.SetResult()
                    }), await o.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena",
                        10, "执行服务器4c任务行为完成")
            }],
            Type: 0
        })
    }
    PushChooseCardAction(a) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送抽卡行为,推送到行为队列中");
        this.AddActionQueue({
            ActionList: [async () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器抽卡行为开始");
                const o = new CustomPromise_1.CustomPromise;
                var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.SelectCardData,
                    t = (t.SelectNum = a.TG1, t.SetSelectCardDataList(a.Jg1), {
                        ConfirmFunc: async t => {
                            await ControllerHolder_1.ControllerHolder
                                .PhantomArenaBattleController
                                .RequestPhantomBattleCardSelect(t) && (o.SetResult(),
                                    this.Proxy.ChooseCardPanel.SetActive(!1))
                        },
                        CardDataList: t.GetSelectCardDataList(),
                        LimitCount: ModelManager_1.ModelManager.PhantomArenaBattleModel
                            .SelectCardData.SelectNum,
                        GuideType: "BvbSelectCard"
                    });
                this.Proxy.ChooseCardPanel.SetChooseCardData(t), this.Proxy.ChooseCardPanel
                    .SetActive(!0), await o.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "PhantomArena", 10, "执行服务器抽卡行为完成")
            }],
            Type: 1
        })
    }
    PushDiscardCardAction(a) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送弃牌行为,推送到行为队列中");
        this.AddActionQueue({
            ActionList: [async () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器弃牌行为开始");
                const o = new CustomPromise_1.CustomPromise;
                var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData,
                    t = (t.DiscardCardNum = a.iG1, t.RefreshHandData(a.Jg1), t
                        .GetHandCardDataList()
                        .filter(t => !t.IsNoAllowDiscard)),
                    t = {
                        CardDataList: t,
                        LimitCount: ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData
                            .DiscardCardNum,
                        ConfirmFunc: async t => {
                            await ControllerHolder_1.ControllerHolder
                                .PhantomArenaBattleController
                                .RequestPhantomBattleDiscardCard(t), this.Proxy.DiscardPanel
                                .SetActive(!1), o.SetResult()
                        },
                        TitleTips: "PhantomBattle_1168",
                        SelectedTips: "PhantomBattle_1170"
                    };
                this.Proxy.DiscardPanel.SetDiscardCardData(t), this.Proxy.DiscardPanel
                    .SetActive(!0), await o.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "PhantomArena", 10, "执行服务器弃牌行为完成")
            }],
            Type: 2
        })
    }
    PushReserveCardAction(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送保留卡行为,推送到行为队列中");
        this.AddActionQueue({
            ActionList: [async () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器保留卡行为开始");
                const o = new CustomPromise_1.CustomPromise;
                var t = e.zau,
                    a = ModelManager_1.ModelManager.PhantomArenaModel.CreateCardDataList(e.Jg1);
                this.Proxy.DiscardPanel.SetDiscardCardData({
                        CardDataList: a,
                        LimitCount: t,
                        ConfirmFunc: async t => {
                            await ControllerHolder_1.ControllerHolder
                                .PhantomArenaBattleController
                                .RequestPhantomBattleSelectReserveCard(t), this.Proxy
                                .DiscardPanel.SetActive(!1), await this.Proxy.OwnArea
                                .HandArea.RecycleCard(t), o.SetResult()
                        },
                        TitleTips: "PhantomBattle_1171",
                        SelectedTips: "PhantomBattle_1172"
                    }), this.Proxy.DiscardPanel.SetActive(!0), await o.Promise, Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器保留卡行为完成")
            }],
            Type: 3
        })
    }
    PushBattleCallCardAction(i) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送召唤卡行为,推送到行为队列中");
        this.AddActionQueue({
            ActionList: [async () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器召唤卡行为开始");
                const o = new CustomPromise_1.CustomPromise;
                var t = i.fBm,
                    a = ModelManager_1.ModelManager.PhantomArenaModel.CreateCardDataList(i.mBm);
                const e = i.gBm;
                this.Proxy.DiscardPanel.SetDiscardCardData({
                    CardDataList: a,
                    LimitCount: t,
                    ConfirmFunc: async t => {
                        t = await ControllerHolder_1.ControllerHolder
                            .PhantomArenaBattleController
                            .RequestPhantomBattleCallCard(i.dBm, t, e);
                        this.Proxy.DiscardPanel.SetActive(!1), o.SetResult(t)
                    },
                    TitleTips: "PhantomBattle_1167",
                    SelectedTips: "PhantomBattle_1169",
                    GuideType: "BvbSelectCard"
                }), this.Proxy.DiscardPanel.SetActive(!0);
                a = await o.Promise;
                Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器召唤卡行为完成"),
                    this.PushBattleCallCardShowAction(e, a), this.TryFinishGuide(i.cBm)
            }],
            Type: 4
        })
    }
    PushBattleCallCardShowAction(t, o) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送召唤卡展示行为,推送到行为队列中");
        const a = o.map(t => t.kg1);
        ModelManager_1.ModelManager.PhantomArenaBattleModel.AddWaitCallCardIdList(a);
        this.AddActionQueue({
            ActionList: [async () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器召唤卡展示行为开始"),
                    t === Protocol_1.Aki.Protocol.yBm.Proto_Heap ? await this.Proxy.OwnArea
                    .CallLibraryCardListToFight(o) : await this.Proxy.OwnArea
                    .CallHandCardListToFight(o), ModelManager_1.ModelManager
                    .PhantomArenaBattleModel.RemoveWaitCallCardIdList(a), Log_1.Log
                .CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器召唤卡展示行为完成")
            }],
            Type: 5
        })
    }
    PushReconstructCardAction(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送重构卡牌行为,推送到行为队列中");
        this.AddActionQueue({
            ActionList: [async () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器重构卡牌行为开始");
                const o = new CustomPromise_1.CustomPromise;
                var t = e.fBm,
                    a = ModelManager_1.ModelManager.PhantomArenaModel.CreateCardDataList(e.mBm),
                    a = (this.Proxy.DiscardPanel.SetDiscardCardData({
                        CardDataList: a,
                        LimitCount: t,
                        ConfirmFunc: async t => {
                            t = await ControllerHolder_1.ControllerHolder
                                .PhantomArenaBattleController
                                .RequestPhantomBattleReconstructCard(e.dBm, t);
                            this.Proxy.DiscardPanel.SetActive(!1), o.SetResult(t)
                        },
                        TitleTips: "PhantomBattle_1173",
                        SelectedTips: "PhantomBattle_1174"
                    }), this.Proxy.DiscardPanel.SetActive(!0), await o.Promise);
                await this.Proxy.OwnArea.HandArea.ReconstructHandCardToRecycle(a), this
                    .TryFinishGuide(e.cBm), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "PhantomArena", 10, "执行服务器重构卡牌行为完成")
            }],
            Type: 6
        })
    }
    PushTriggerPassiveSkillInteractAction(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送被动技能选择行为,推送到行为队列中");
        this.AddActionQueue({
            ActionList: [async () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器被动技能选择行为开始"),
                    await new PhantomArenaPassiveSkillTriggerLogic_1
                    .PhantomArenaPassiveSkillTriggerLogic(t, this.Proxy)
                    .Execute(), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10,
                        "执行服务器被动技能选择行为完成")
            }],
            Type: 7
        })
    }
    PushSkillEffectAction() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送技能效果行为,推送到行为队列中");
        this.AddActionQueue({
            ActionList: [async () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器技能效果行为开始"),
                    await this.Proxy.BuffEffectManager.ShowSkillEffect(), Log_1.Log
                .CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器技能效果行为完成")
            }],
            Type: 8
        })
    }
    PushFieldSkillEffectAction() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "推送领域技能效果行为,推送到行为队列中");
        this.AddActionQueue({
            ActionList: [async () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器领域技能效果行为开始"),
                    await this.Proxy.OwnArea.ShowField(), Log_1.Log.CheckInfo() && Log_1.Log
                    .Info("PhantomArena", 10, "执行服务器领域技能效果行为完成")
            }],
            Type: 9
        })
    }
    PushCardDurableEmptyAction(a) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送卡牌耐久空通知,推送到行为队列中"), ModelManager_1
            .ModelManager.PhantomArenaBattleModel.AddWaitReconstructCardIdList([a.$g1]);
        this.AddActionQueue({
            ActionList: [async () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器卡牌耐久空通知行为开始");
                var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData,
                    o = t.GetBattleCardByCardId(a.$g1);
                a.hBm === Protocol_1.Aki.Protocol.vBm.Proto_BackHeap ? (t.RemoveCardToLibrary(a
                            .$g1, a.lBm), await this.Proxy.OwnArea.FunctionalArea
                        .RemoveCardToLibrary(o.Index)) : a.hBm === Protocol_1.Aki.Protocol.vBm
                    .Proto_Destroy && (t.DestroyFightCard(a.$g1), await this.Proxy.OwnArea
                        .FunctionalArea.DestroyCardByLibrary(o.Index)), ModelManager_1
                    .ModelManager.PhantomArenaBattleModel.RemoveWaitReconstructCardIdList([a
                        .$g1]), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10,
                        "执行服务器卡牌耐久空通知行为完成")
            }],
            Type: 10
        })
    }
    PushCountSkillEffectAction(t, o) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送卡牌计数表现,推送到行为队列中");
        var a = async () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器卡牌计数表现行为开始"), await this.Proxy
                .OwnArea.FunctionalArea.RefreshEffect(t, o), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "PhantomArena", 10, "执行服务器卡牌计数表现行为完成")
        };
        if (this.ActionQueue.Empty) {
            const e = {
                ActionList: [a],
                Type: 11,
                CardIdList: [t]
            };
            void this.AddActionQueue(e)
        } else {
            const e = this.ActionQueue.Get(this.ActionQueue.Size - 1);
            if (e && 11 === e.Type) {
                for (const i of e.CardIdList)
                    if (t === i) {
                        const e = {
                            ActionList: [a],
                            Type: 11,
                            CardIdList: [t]
                        };
                        return void this.AddActionQueue(e)
                    } e.ActionList.push(a), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10,
                    "服务器卡牌计数表现插入到最尾部已存在的行为列表中")
            } else {
                const e = {
                    ActionList: [a],
                    Type: 11,
                    CardIdList: [t]
                };
                void this.AddActionQueue(e)
            }
        }
    }
    PushBattleResultAction(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送战斗结果行为,推送到行为队列中");
        this.AddActionQueue({
            ActionList: [() => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器战斗结果行为开始"),
                    ControllerHolder_1.ControllerHolder.PhantomArenaBattleController
                    .TriggerPhantomBattleResultShow(t), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "PhantomArena", 10, "执行服务器战斗结果行为完成")
            }],
            Type: 12
        })
    }
    PauseAction() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器行为暂停"), this.IsInPause = !0
    }
    async ResumeAction() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器行为恢复"), this.IsInPause = !1, await this
            .HandleAction()
    }
    InAction() {
        return this.IsInAction
    }
    async WaitHandleFinish() {
        await this.HandleActionPromise?.Promise
    }
    async HandleAction() {
        if (!this.IsInAction && !this.IsInPause)
            if (this.ActionQueue.Empty) this.IsInAction = !1, this.HandleActionPromise?.SetResult(), this
                .HandleActionPromise = void 0;
            else {
                this.IsInAction = !0;
                var t = this.ActionQueue.Pop();
                if (t) try {
                    var o = [];
                    for (const a of t.ActionList) o.push(a());
                    await Promise.all(o)
                } catch (t) {
                    t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("PhantomArena", 10,
                        "执行服务器行为队列异常", t, ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error(
                        "PhantomArena", 10, "执行服务器行为队列异常", ["error", t])
                }
                this.IsInAction = !1, await this.HandleAction()
            }
    }
    AddActionQueue(t) {
        this.HandleActionPromise || (this.HandleActionPromise = new CustomPromise_1.CustomPromise), this.ActionQueue
            .Push(t), this.HandleAction()
    }
    TryFinishGuide(t, o) {
        t = {
            CardId: t
        };
        this.Proxy.GuideManager.TryFinishGuideByType("BvbUseItemCardSkill", t), this.Proxy.GuideManager
            .TryFinishGuideByType("BvbUseFieldCardSkill", t)
    }
}
exports.PhantomArenaBattleServerActionQueue = PhantomArenaBattleServerActionQueue;
//# sourceMappingURL=PhantomArenaBattleServerActionQueue.js.map
