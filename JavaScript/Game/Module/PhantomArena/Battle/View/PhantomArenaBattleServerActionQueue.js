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
    constructor(o) {
        this.Proxy = o, this.ActionQueue = new Queue_1.Queue, this.IsInAction = !1, this.IsInPause = !1, this.HandleActionPromise = void 0
    }
    PushFourTaskAction(a) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送4c任务,推送到行为队列中");
        this.AddActionQueue(async () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器4c任务行为开始");
            const o = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData,
                t = (o.AddFourCostCard(a), new CustomPromise_1.CustomPromise);
            ControllerHolder_1.ControllerHolder.PhantomArenaBattleController.OpenPhantomArenaCoreCardView(() => {
                o.CanShowFourCostView = !1, this.Proxy.OwnArea.HandArea.AddCard([o.CoreCardId]), t.SetResult()
            }), await t.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器4c任务行为完成")
        })
    }
    PushChooseCardAction(a) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送抽卡行为,推送到行为队列中");
        this.AddActionQueue(async () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器抽卡行为开始");
            const t = new CustomPromise_1.CustomPromise;
            var o = ModelManager_1.ModelManager.PhantomArenaBattleModel.SelectCardData,
                o = (o.SelectNum = a.TG1, o.SetSelectCardDataList(a.Jg1), {
                    ConfirmFunc: async o => {
                        await ControllerHolder_1.ControllerHolder.PhantomArenaBattleController.RequestPhantomBattleCardSelect(o) && (t.SetResult(), this.Proxy.ChooseCardPanel.SetActive(!1))
                    },
                    CardDataList: o.GetSelectCardDataList(),
                    LimitCount: ModelManager_1.ModelManager.PhantomArenaBattleModel.SelectCardData.SelectNum,
                    GuideType: "BvbSelectCard"
                });
            this.Proxy.ChooseCardPanel.SetChooseCardData(o), this.Proxy.ChooseCardPanel.SetActive(!0), await t.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器抽卡行为完成")
        })
    }
    PushDiscardCardAction(a) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送弃牌行为,推送到行为队列中");
        this.AddActionQueue(async () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器弃牌行为开始");
            const t = new CustomPromise_1.CustomPromise;
            var o = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData,
                o = (o.DiscardCardNum = a.iG1, o.RefreshHandData(a.Jg1), o.GetHandCardDataList().filter(o => !o.IsNoAllowDiscard)),
                o = {
                    CardDataList: o,
                    LimitCount: ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.DiscardCardNum,
                    ConfirmFunc: async o => {
                        await ControllerHolder_1.ControllerHolder.PhantomArenaBattleController.RequestPhantomBattleDiscardCard(o), this.Proxy.DiscardPanel.SetActive(!1), t.SetResult()
                    },
                    TitleTips: "PhantomBattle_1168",
                    SelectedTips: "PhantomBattle_1170"
                };
            this.Proxy.DiscardPanel.SetDiscardCardData(o), this.Proxy.DiscardPanel.SetActive(!0), await t.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器弃牌行为完成")
        })
    }
    PushReserveCardAction(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送保留卡行为,推送到行为队列中");
        this.AddActionQueue(async () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器保留卡行为开始");
            const t = new CustomPromise_1.CustomPromise;
            var o = e.zau,
                a = ModelManager_1.ModelManager.PhantomArenaModel.CreateCardDataList(e.Jg1);
            this.Proxy.DiscardPanel.SetDiscardCardData({
                CardDataList: a,
                LimitCount: o,
                ConfirmFunc: async o => {
                    await ControllerHolder_1.ControllerHolder.PhantomArenaBattleController.RequestPhantomBattleSelectReserveCard(o), this.Proxy.DiscardPanel.SetActive(!1), await this.Proxy.OwnArea.HandArea.RecycleCard(o), t.SetResult()
                },
                TitleTips: "PhantomBattle_1171",
                SelectedTips: "PhantomBattle_1172"
            }), this.Proxy.DiscardPanel.SetActive(!0), await t.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器保留卡行为完成")
        })
    }
    PushBattleCallCardAction(n) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送召唤卡行为,推送到行为队列中");
        this.AddActionQueue(async () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器召唤卡行为开始");
            const t = new CustomPromise_1.CustomPromise;
            var o = n.Vxm,
                a = ModelManager_1.ModelManager.PhantomArenaModel.CreateCardDataList(n.Nxm);
            const e = n.jxm;
            this.Proxy.DiscardPanel.SetDiscardCardData({
                CardDataList: a,
                LimitCount: o,
                ConfirmFunc: async o => {
                    o = await ControllerHolder_1.ControllerHolder.PhantomArenaBattleController.RequestPhantomBattleCallCard(n.Fxm, o, e);
                    this.Proxy.DiscardPanel.SetActive(!1), t.SetResult(o)
                },
                TitleTips: "PhantomBattle_1167",
                SelectedTips: "PhantomBattle_1169",
                GuideType: "BvbSelectCard"
            }), this.Proxy.DiscardPanel.SetActive(!0);
            a = await t.Promise;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器召唤卡行为完成"), this.PushBattleCallCardShowAction(e, a), this.TryFinishGuide(n.Gxm)
        })
    }
    PushBattleCallCardShowAction(o, t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送召唤卡展示行为,推送到行为队列中");
        const a = t.map(o => o.kg1);
        ModelManager_1.ModelManager.PhantomArenaBattleModel.AddWaitCallCardIdList(a);
        this.AddActionQueue(async () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器召唤卡展示行为开始"), o === Protocol_1.Aki.Protocol.Qxm.Proto_Heap ? await this.Proxy.OwnArea.CallLibraryCardListToFight(t) : await this.Proxy.OwnArea.CallHandCardListToFight(t), ModelManager_1.ModelManager.PhantomArenaBattleModel.RemoveWaitCallCardIdList(a), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器召唤卡展示行为完成")
        })
    }
    PushReconstructCardAction(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送重构卡牌行为,推送到行为队列中");
        this.AddActionQueue(async () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器重构卡牌行为开始");
            const t = new CustomPromise_1.CustomPromise;
            var o = e.Vxm,
                a = ModelManager_1.ModelManager.PhantomArenaModel.CreateCardDataList(e.Nxm),
                a = (this.Proxy.DiscardPanel.SetDiscardCardData({
                    CardDataList: a,
                    LimitCount: o,
                    ConfirmFunc: async o => {
                        o = await ControllerHolder_1.ControllerHolder.PhantomArenaBattleController.RequestPhantomBattleReconstructCard(e.Fxm, o);
                        this.Proxy.DiscardPanel.SetActive(!1), t.SetResult(o)
                    },
                    TitleTips: "PhantomBattle_1173",
                    SelectedTips: "PhantomBattle_1174"
                }), this.Proxy.DiscardPanel.SetActive(!0), await t.Promise);
            await this.Proxy.OwnArea.HandArea.ReconstructHandCardToRecycle(a), this.TryFinishGuide(e.Gxm), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器重构卡牌行为完成")
        })
    }
    PushTriggerPassiveSkillInteractAction(o) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送被动技能选择行为,推送到行为队列中");
        this.AddActionQueue(async () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器被动技能选择行为开始"), await new PhantomArenaPassiveSkillTriggerLogic_1.PhantomArenaPassiveSkillTriggerLogic(o, this.Proxy).Execute(), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器被动技能选择行为完成")
        })
    }
    PushSkillEffectAction() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送技能效果行为,推送到行为队列中");
        this.AddActionQueue(async () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器技能效果行为开始"), await this.Proxy.BuffEffectManager.ShowSkillEffect(), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器技能效果行为完成")
        })
    }
    PushFieldSkillEffectAction() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "推送领域技能效果行为,推送到行为队列中");
        this.AddActionQueue(async () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器领域技能效果行为开始"), await this.Proxy.OwnArea.ShowField(), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器领域技能效果行为完成")
        })
    }
    PushCardDurableEmptyAction(a) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送卡牌耐久空通知,推送到行为队列中"), ModelManager_1.ModelManager.PhantomArenaBattleModel.AddWaitReconstructCardIdList([a.$g1]);
        this.AddActionQueue(async () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器卡牌耐久空通知行为开始");
            var o = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData,
                t = o.GetBattleCardByCardId(a.$g1);
            a.Bxm === Protocol_1.Aki.Protocol.Wxm.Proto_BackHeap ? (o.RemoveCardToLibrary(a.$g1, a.kxm), await this.Proxy.OwnArea.FunctionalArea.RemoveCardToLibrary(t.Index)) : a.Bxm === Protocol_1.Aki.Protocol.Wxm.Proto_Destroy && (o.DestroyFightCard(a.$g1), await this.Proxy.OwnArea.FunctionalArea.DestroyCardByLibrary(t.Index)), ModelManager_1.ModelManager.PhantomArenaBattleModel.RemoveWaitReconstructCardIdList([a.$g1]), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器卡牌耐久空通知行为完成")
        })
    }
    PushCountSkillEffectAction(o, t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服推送卡牌计数表现,推送到行为队列中");
        this.AddActionQueue(async () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器卡牌计数表现行为开始"), await this.Proxy.OwnArea.FunctionalArea.RefreshEffect(o, t), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器卡牌计数表现行为完成")
        })
    }
    PushBattleResultAction(o) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "服务器推送战斗结果行为,推送到行为队列中");
        this.AddActionQueue(() => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器战斗结果行为开始"), ControllerHolder_1.ControllerHolder.PhantomArenaBattleController.TriggerPhantomBattleResultShow(o), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器战斗结果行为完成")
        })
    }
    PauseAction() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器行为暂停"), this.IsInPause = !0
    }
    async ResumeAction() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行服务器行为恢复"), this.IsInPause = !1, await this.HandleAction()
    }
    InAction() {
        return this.IsInAction
    }
    async WaitHandleFinish() {
        await this.HandleActionPromise?.Promise
    }
    async HandleAction() {
        if (!this.IsInAction && !this.IsInPause)
            if (this.ActionQueue.Empty) this.IsInAction = !1, this.HandleActionPromise?.SetResult(), this.HandleActionPromise = void 0;
            else {
                this.IsInAction = !0;
                var o = this.ActionQueue.Pop();
                if (o) try {
                    await o()
                } catch (o) {
                    o instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("PhantomArena", 10, "执行服务器行为队列异常", o, ["error", o.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 10, "执行服务器行为队列异常", ["error", o])
                }
                this.IsInAction = !1, await this.HandleAction()
            }
    }
    AddActionQueue(o) {
        this.HandleActionPromise || (this.HandleActionPromise = new CustomPromise_1.CustomPromise), this.ActionQueue.Push(o), this.HandleAction()
    }
    TryFinishGuide(o, t) {
        o = {
            CardId: o
        };
        this.Proxy.GuideManager.TryFinishGuideByType("BvbUseItemCardSkill", o), this.Proxy.GuideManager.TryFinishGuideByType("BvbUseFieldCardSkill", o)
    }
}
exports.PhantomArenaBattleServerActionQueue = PhantomArenaBattleServerActionQueue;
//# sourceMappingURL=PhantomArenaBattleServerActionQueue.js.map