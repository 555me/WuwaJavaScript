"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrRoadNetworkMainView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    BuildingMapMoveComponent_1 = require("../../../Activity/ActivityContent/MoonChasing/Main/Build/BuildingMapMoveComponent"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LongPressButton_1 = require("../../../Util/LongPressButton"),
    InfrastructureController_1 = require("../../InfrastructureController"),
    InfrastructureDefine_1 = require("../../InfrastructureDefine"),
    InfrastructureFireExpPanel_1 = require("../Main/InfrastructureFireExpPanel"),
    InfrRoadNetworkMapPanel_1 = require("./InfrRoadNetworkMapPanel");
class InfrRoadNetworkMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, this.A5m = new InfrRoadNetworkMapPanel_1.InfrRoadNetworkMapPanel, this.v4m = new InfrastructureFireExpPanel_1.InfrastructureFireExpPanel, this.ujm = void 0, this.o4o = void 0, this.ZoomIn = void 0, this.ZoomOut = void 0, this.U5m = !1, this.IRe = void 0, this.x5m = Protocol_1.Aki.Protocol.VNm.Proto_Road, this.B5m = 0, this.klf = !1, this.e6f = 1, this.t6f = [0, 0], this.P4o = () => {
            this.o4o.LongPressScroll(-this.o4o.ScaleStep)
        }, this.w4o = () => {
            this.o4o.LongPressScroll(this.o4o.ScaleStep)
        }, this.CHs = t => {
            this.o4o.SliderScroll(t)
        }, this.Xjs = t => {
            this.GetSlider(7).SetValue(this.o4o.MapScale, !0), this.A5m.RefreshMarkScale(this.o4o.MapScale)
        }, this.k5m = () => {
            this.U5m && (this.U5m = !1, this.ujm = void 0, UiManager_1.UiManager.CloseView("InfrRoadNetworkInfoView"), this.A5m.DeselectMark(), this.PlaySequence("ShowView"), t = CommonParamById_1.configCommonParamById.GetFloatConfig("InfrRoadNetworkFocalTime"), this.o4o.ScaleToTarget(this.e6f, this.t6f, 0, t, 0));
            var t = this.A5m.GetRootItem().GetAnchorOffset();
            this.t6f = [-t.X / this.e6f, -t.Y / this.e6f], this.i6f()
        }, this.q5m = t => {
            this.ujm || this.PlaySequence("SweepCarrier"), this.ujm = t, this.U5m = !0;
            var i = {
                    InfoParam: t,
                    BuildCb: () => {
                        this.P5m()
                    },
                    CloseCb: () => {
                        this.k5m()
                    }
                },
                i = (UiManager_1.UiManager.IsViewOpen("InfrRoadNetworkInfoView") ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.InfrastructureSelectRoadNetworkMark, i) : UiManager_1.UiManager.OpenView("InfrRoadNetworkInfoView", i, (t, i) => {
                    t && this.AddChildViewById(i)
                }), this.e6f = this.o4o.MapScale, this.A5m.GetRootItem().GetAnchorOffset()),
                i = (this.t6f = [-i.X / this.e6f, -i.Y / this.e6f], CommonParamById_1.configCommonParamById.GetFloatConfig("InfrRoadNetworkFocalTime"));
            let e = void 0;
            e = t.DeliveryType === Protocol_1.Aki.Protocol.VNm.Proto_Road ? this.A5m.GetMarkUiPosition(t.RoadId) : this.A5m.GetObservatoryMarkUiPosition();
            var t = this.GetItem(12).GetUIWorldPosition(),
                s = CommonParamById_1.configCommonParamById.GetFloatConfig("InfrRoadNetworkFoaclScale");
            e = [e[0] - t.X / s, e[1] - t.Y / s], this.o4o.ScaleToTarget(s, e, 0, i, 1), this.i6f()
        }, this.G5m = t => {
            var i, e;
            0 === t.length ? (this.GetText(8).ShowTextNew("BuildRoadNet_SmsNotReceived"), this.GetText(10).SetUIActive(!1)) : (this.GetText(10).SetUIActive(!0), t = t.sort((t, i) => i.CreateTime - t.CreateTime)[0], i = ConfigManager_1.ConfigManager.InfrastructureConfig.GetInfrPasserConfigById(t.PasserId), e = ConfigManager_1.ConfigManager.InfrastructureConfig.GetRoadConfigById(t.RoadId), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), "BuildRoad_InfrPasser", new LguiUtil_1.TableTextArgNew(i.Name), new LguiUtil_1.TableTextArgNew(e.Name), t.GiftCount))
        }, this.mTf = () => {
            this.A5m.RefreshAllMarks()
        }, this.D1c = () => {
            this.k5m()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UISliderComponent],
            [8, UE.UIText],
            [9, UE.UIDraggableComponent],
            [10, UE.UIText],
            [11, UE.UITexture],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [15, this.D1c]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InfrastructureRoadNoticeUpdate, this.G5m), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InfrastructureTraceRoadUpdate, this.mTf)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InfrastructureRoadNoticeUpdate, this.G5m), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InfrastructureTraceRoadUpdate, this.mTf)
    }
    async OnBeforeStartAsync() {
        this.j5m(this.OpenParam), await InfrastructureController_1.InfrastructureController.RequestInfrastructureInfoRequest(), await Promise.all([this.e7a(), this.F5m(), this.N5m()]), await this.cQa()
    }
    j5m(t) {
        t && (this.x5m = t.DeliveryType, this.B5m = t.RoadId, this.klf = t.NeedPlayFinishSeq ?? !1)
    }
    async e7a() {
        await this.Qyi.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    async F5m() {
        await this.A5m.CreateThenShowByActorAsync(this.GetDraggable(9).GetOwner(), this.OpenParam), this.A5m.SetOnClickMarkCb(this.q5m)
    }
    async N5m() {
        await this.v4m.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())
    }
    async cQa() {
        this.Qyi.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.Qyi.SetHelpCallBack(() => {
            var t = ConfigManager_1.ConfigManager.InfrastructureConfig.GetHelpIdActivity();
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(t)
        }), await this.Qyi.SetCurrencyItemList([InfrastructureDefine_1.INFR_BATTLE_MATERIAL_ID, InfrastructureDefine_1.INFR_COLLECTION_MATERIAL_ID, InfrastructureDefine_1.INFR_QUEST_MATERIAL_ID])
    }
    OnStart() {
        this.V5m(), this.H5m(), this.fHs(), this.djm(), this.G5m([]), this.r6f()
    }
    OnBeforeShow() {
        this.A5m.RefreshMarkScale(this.o4o.MapScale), this.o4o.BindTouch(), this.o4o.AddGamepadEvent()
    }
    OnAfterHide() {
        this.o4o.UnbindTouch(), this.o4o.RemoveGamepadEvent()
    }
    OnAfterPlayStartSequence() {
        this.A5m.ShowMarkUnlock(this.klf, () => {
            this.qlf()
        })
    }
    V5m() {
        this.o4o = new BuildingMapMoveComponent_1.BuildingMapMoveComponent(this.GetDraggable(9));
        var t = CommonParamById_1.configCommonParamById.GetFloatArrayConfig("InfrRoadNetworkMapSizeParam");
        this.o4o.SetScaleSafeArea(t[0], t[1]), this.o4o.PointerBeginDragExtraCallBack = this.k5m, this.o4o.PointerUpExtraCallBack = this.k5m, this.o4o.SetChangeScaleCallback(this.Xjs)
    }
    fHs() {
        var t = this.GetSlider(7);
        t.SetMinValue(this.o4o.MapScaleSafeArea.Min, !1, !1), t.SetMaxValue(this.o4o.MapScaleSafeArea.Max, !1, !1), t.OnValueChangeCb.Bind(this.CHs), this.ZoomIn = new LongPressButton_1.LongPressButton(this.GetButton(5), this.w4o), this.ZoomOut = new LongPressButton_1.LongPressButton(this.GetButton(6), this.P4o)
    }
    H5m() {
        this.v4m.SetOnClickHelpCb(() => {
            var t = ConfigManager_1.ConfigManager.InfrastructureConfig.GetHelpIdRoadProcess();
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(t)
        }), this.klf && this.v4m.RefreshExpBeforeRoadBuilt(this.B5m)
    }
    djm() {
        var t = this.OpenParam;
        t && !t.NeedPlayFinishSeq && this.A5m.SelectMark(this.x5m, this.B5m)
    }
    qlf() {
        if (this.klf) {
            const t = () => {
                this.klf && (this.klf = !1, this.GetTexture(11).SetUIActive(!1), UiManager_1.UiManager.OpenView("InfrastructureSettleView", {
                    DeliveryType: this.x5m,
                    RoadId: this.B5m
                }))
            };
            this.v4m.SetOnDigitSequenceFinishCb(t), this.A5m.RefreshFinishTextureLine(this.B5m), this.PlaySequence("Finish", () => {
                this.A5m.ShowMarkFinishSeq(this.x5m, this.B5m, () => {
                    this.v4m.UpdateExp() || t()
                })
            })
        } else this.GetTexture(11).SetUIActive(!1)
    }
    r6f() {
        var t = CommonParamById_1.configCommonParamById.GetFloatConfig("InfrRoadNetworkMapDefaultSize"),
            i = CommonParamById_1.configCommonParamById.GetIntArrayConfig("InfrRoadNetworkMapDefaultPos");
        if (this.e6f = t, this.t6f = i, this.klf) {
            let t = void 0;
            t = this.x5m === Protocol_1.Aki.Protocol.VNm.Proto_Road ? this.A5m.GetMarkUiPosition(this.B5m) : this.A5m.GetObservatoryMarkUiPosition();
            var e = CommonParamById_1.configCommonParamById.GetFloatConfig("InfrRoadNetworkFoaclScale");
            this.o4o.SetScale(e, 5), this.o4o.MoveToTarget(t, 0, 0)
        } else this.o4o.SetScale(t, 5), this.o4o.MoveToTarget(i, 0, 0)
    }
    i6f() {
        this.Qyi.SetUiActive(!this.U5m), this.GetItem(3).SetUIActive(!this.U5m), this.GetButton(15).RootUIComp.SetUIActive(this.U5m), this.U5m && !UiManager_1.UiManager.IsViewOpen("InfrRoadNetworkInfoView") && UiManager_1.UiManager.OpenView("InfrRoadNetworkInfoView", {
            InfoParam: this.ujm,
            BuildCb: () => {
                this.P5m()
            },
            CloseCb: () => {
                this.k5m()
            }
        }, (t, i) => {
            t && this.AddChildViewById(i)
        })
    }
    OnBeforeDestroy() {
        this.o4o.Destroy(), this.IRe && (TimerSystem_1.GameplayTimerSystem.Remove(this.IRe), this.IRe = void 0)
    }
    async P5m() {
        this.ujm && (this.ujm.DeliveryType === Protocol_1.Aki.Protocol.VNm.Proto_Road ? await InfrastructureController_1.InfrastructureController.RequestInfrastructureRoadBuild(this.ujm.RoadId) : await InfrastructureController_1.InfrastructureController.RequestInfrastructureLevelUp())
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        return 0 !== t.length && "RoadMark" === t[0] ? this.A5m?.GetGuideUiItemAndUiItemForShowEx(t) : void 0
    }
}
exports.InfrRoadNetworkMainView = InfrRoadNetworkMainView;
//# sourceMappingURL=InfrRoadNetworkMainView.js.map