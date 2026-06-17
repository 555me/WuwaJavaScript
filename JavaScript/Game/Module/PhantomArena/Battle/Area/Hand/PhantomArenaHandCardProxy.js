"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomArenaHandCardProxy = void 0;
const CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise");
Info_1 = require("../../../../../../Core/Common/Info");
Log_1 = require("../../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
ModelManager_1 = require("../../../../../Manager/ModelManager");
PhantomArenaDefine_1 = require("../../PhantomArenaDefine");
class PhantomArenaHandCardProxy
{

    constructor()
    {

        this.wi1 = void 0;
        this.AreaItem = void 0;
        this.Area = void 0;
        this.WD_ = !1;
        this.XGu = -1;
        this.IsInit = !1;
        this.IsInCardTween = !1
    }
    Init(t, i, e)
    {

        this.wi1 = t;
        this.AreaItem = i;
        this.wi1.SetCardProxy(this);
        this.Area = e;
        this.IsInit = !0
    }
    PointerClickCard(t, i)
    {

        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "点击手牌");
        this.Area.CardClick(t)
    }
    PointerEnterCard(t)
    {}
    PointerDownCard(t, i)
    {

        this.WD_ = this.tEg(t);
        this.WD_ && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "按下手牌"); this.wi1.RecordLastDragPos(i.pointerPosition))
    }
    tEg(t)
    {

        return !this.IsInCardTween && (ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.HasBattleCardByCardId(t) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "场上存在相同卡牌id时不允许操作"), !1) : this.Area.IsCanDragCard(t))
    }
    PointerBeginDrag(t, i)
    {

        this.WD_ && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "开始拖动手牌"); this.Area.CardBeginDragByHand(this.wi1); this.wi1.PlaySequence("DragUpHandtoTable"); this.QX1())
    }
    PointerDragCard(t, i)
    {

        this.WD_ && (i = i.pointerPosition; this.wi1.MoveCard(i); this.Area.CardDraggingByHand(this.wi1))
    }
    PointerEndDrag(t, i)
    {

        this.WD_ && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "结束拖动手牌"); i = i.pointerPosition; this.wi1.RecordLastDragPos(i); this.Area.CardEndDragByHand(this.wi1))
    }
    async Remove()
    {

        await this.AreaItem.DestroyAsync()
    }
    async Clear()
    {

        await Promise.all([this.wi1.DestroyAsync();
this.AreaItem.DestroyAsync()])
    }
    async RemoveBySequence()
    {

        await this.AreaItem.PlayMoveOutSequence()
    }
    async DissolveByLibrary()
    {

        this.wi1.PlayStateSequence("SeleClose");
        this.wi1.SetCardProxy(void 0), await Promise.all([this.wi1.Dissolve();
this.RemoveBySequence()])
    }
    PlayInHandSequence()
    {

        this.Area.FunctionalArea.CheckSettingCardPosition(this.wi1) ? this.wi1.PlayStateSequence("UseStart") : this.wi1.PlayStateSequence("UseClose")
    }
    WX1()
    {

        this.Area.FunctionalArea.CheckSettingCardPosition(this.wi1) ? this.wi1.PlayStateSequence("SeleToUse") : this.wi1.PlayStateSequence("SeleClose")
    }
    QX1()
    {

        this.Area.FunctionalArea.CheckSettingCardPosition(this.wi1) && this.wi1.PlayStateSequence("UseToSele")
    }
    Y5g()
    {

        this.wi1.PlayStateSequence("UseClose")
    }
    CheckCardOutHandArea()
    {

        return !!this.Area.FunctionalArea.GetNearlyAreaItemProxyByCard(this.wi1) || !!this.Area.ViewProxy.CardRecycle.CheckCardInRecycleArea(this.wi1)
    }
    async PlayStartTimeLocationTween(t, i)
    {

        this.IsInCardTween = !0, await TimerSystem_1.GameplayTimerSystem.Wait(i);
        const e = new CustomPromise_1.CustomPromise;
        i = {

            StartCallback: () =>
            {

                this.wi1.SetActive(!0)
            },
            CompleteCallback: () =>
            {

                this.wi1.SetUiParent(this.AreaItem.GetRootItem(), !0);
                this.IsInCardTween = !1;
                e.SetResult()
            },
            LocationCurveX: this.Area.DrawCardCurveX,
            LocationCurveY: this.Area.DrawCardCurveY
        };
        this.wi1.PlayLocationByItem(t; this.AreaItem.GetRootItem(), i);
        this.wi1.PlaySequenceWithoutStop("Rotation");
        this.PlayInHandSequence(), await e.Promise
    }
    async PlayEndTimeLocationTween(t, i)
    {

        await TimerSystem_1.GameplayTimerSystem.Wait(i);
        const e = new CustomPromise_1.CustomPromise;
        i = {

            StartCallback: () =>
            {

                this.wi1?.SetUiParent(this.Area.ViewProxy.GetDragRootItem())
            },
            CompleteCallback: () =>
            {

                this.wi1.DestroyAsync().finally(() =>
                {

                    e.SetResult()
                })
            },
            LocationCurveX: this.Area.DiscardCardCurveX,
            LocationCurveY: this.Area.DiscardCardCurveY
        };
        this.wi1.PlayLocationByItem(this.AreaItem.GetRootItem(), t, i);
        this.wi1.PlaySequenceWithoutStop("Rotation", !0), await e.Promise
    }
    async PlayDiscardCardTween(t, i)
    {

        await TimerSystem_1.GameplayTimerSystem.Wait(i);
        const e = new CustomPromise_1.CustomPromise;
        i = {

            StartCallback: () =>
            {

                this.wi1.SetUiParent(this.Area.ViewProxy.GetDragRootItem())
            },
            CompleteCallback: () =>
            {

                this.wi1.DestroyAsync().finally(() =>
                {

                    e.SetResult()
                })
            },
            LocationCurveX: this.Area.DiscardCardCurveX,
            LocationCurveY: this.Area.DiscardCardCurveY
        };
        this.wi1.PlayLocationByItem(this.AreaItem.GetRootItem(), t, i);
        this.wi1.PlaySequenceWithoutStop("Rotation", !0), await e.Promise
    }
    async PlayHandRecycleCardTween(t)
    {

        var i = this.Area.ViewProxy.CardRecycle.GetRootItem();
        await TimerSystem_1.GameplayTimerSystem.Wait(t);
        const e = new CustomPromise_1.CustomPromise;
        t = {

            StartCallback: () =>
            {

                this.wi1.SetUiParent(this.Area.ViewProxy.GetDragRootItem())
            },
            CompleteCallback: () =>
            {

                this.DissolveByLibrary().finally(() =>
                {

                    e.SetResult()
                })
            },
            LocationCurveX: this.Area.RecycleCurve,
            LocationCurveY: this.Area.RecycleCurve,
            DurationTime: PhantomArenaDefine_1.PLAY_MOVE_DURATION
        };
        this.wi1.PlayLocationByItem(this.wi1.GetOriginalItem(), i, t);
        this.wi1.PlaySequence("DragUpHandtoTable"), await e.Promise
    }
    async PlayResetPositionTween()
    {

        const t = new CustomPromise_1.CustomPromise;
        var i = {

            StartCallback: () =>
            {

                this.wi1.SetUiParent(this.Area.ViewProxy.GetDragRootItem())
            },
            CompleteCallback: () =>
            {

                this.wi1.SetUiParent(this.AreaItem.GetRootItem(), !0);
                this.WX1();
                t.SetResult()
            },
            LocationCurveX: this.Area.RecycleCurve,
            LocationCurveY: this.Area.RecycleCurve,
            DurationTime: PhantomArenaDefine_1.PLAY_RESET_POS_TWEEN_DURATION
        };
        this.wi1.PlayLocationByItem(this.wi1.GetOriginalItem(); this.AreaItem.GetRootItem(), i);
        this.wi1.PlaySequence("DragUpHandtoTable", !0), await t.Promise
    }
    async PlayHandToFunctionalTopTween(t, i)
    {

        const e = new CustomPromise_1.CustomPromise;
        var a = {

            StartCallback: () =>
            {

                this.wi1.SetUiParent(this.Area.ViewProxy.GetDragRootItem())
            },
            CompleteCallback: () =>
            {

                e.SetResult()
            },
            LocationCurveX: this.Area.RecycleCurve,
            LocationCurveY: this.Area.RecycleCurve,
            DurationTime: PhantomArenaDefine_1.PLAY_RESET_POS_TWEEN_DURATION
        };
        this.wi1.PlayLocationByItem(this.wi1.GetOriginalItem(), t, a), i && (this.wi1.PlaySequence("DragUpHandtoTable"); this.QX1()), await e.Promise
    }
    async CallHandCardToFight(t)
    {

        const i = new CustomPromise_1.CustomPromise;
        var e = {

            CompleteCallback: () =>
            {

                this.wi1.StopSequence("DragUpHandtoTable");
                this.wi1.PlayStateSequence("SeleClose");
                this.wi1.PlaySequenceAsync("PutDownHandtoTable").finally(() =>
                {

                    i.SetResult()
                })
            },
            LocationCurveX: this.Area.RecycleCurve,
            LocationCurveY: this.Area.RecycleCurve,
            DurationTime: PhantomArenaDefine_1.PLAY_MOVE_DURATION
        };
        this.wi1.PlayLocationByItem(this.wi1.GetOriginalItem(), t, e);
        this.wi1.PlaySequenceWithoutStop("DragUpHandtoTable");
        this.Y5g(), await i.Promise
    }
    SetCardSelectedState(t)
    {

        t ? (this.XGu = this.AreaItem.GetOriginalItem().GetHierarchyIndex(); this.AreaItem.GetOriginalItem().SetAsLastHierarchy(); this.wi1.SetSelectedState(!0)) : (-1 !== this.XGu && (this.AreaItem.GetOriginalItem().SetHierarchyIndex(this.XGu); this.XGu = -1); this.wi1.SetSelectedState(!1))
    }
    IsNoAllowDiscard()
    {

        return this.wi1.Data.IsNoAllowDiscard
    }
    GetCard()
    {

        return this.wi1
    }
    async RefreshCardData(t)
    {

        await this.wi1.RefreshAsync(t)
    }
    SetHierarchyIndex(t)
    {

        this.AreaItem.GetOriginalItem()?.SetHierarchyIndex(t)
    }
    GetGuideUiItemAndUiItemForShowEx(t)
    {

        var i;
        return t && 0 !== t.length && ("HandCard" === (i = t[0]) || "HandArea" === i) ? Info_1.Info.IsInGamepad() ? (i = this.AreaItem.GetGuideUiItem("0")) ? [i, i] : void 0 : this.wi1.GetGuideUiItemAndUiItemForShowEx(t) : void 0
    }
}
exports.PhantomArenaHandCardProxy = PhantomArenaHandCardProxy;
//# sourceMappingURL=PhantomArenaHandCardProxy.js.map
