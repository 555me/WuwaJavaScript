"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SubPackageDownLoadItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class SubPackageDownLoadItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.OnClickBtnCallBack = void 0, this.OnClickCallBack =
            void 0, this.OnClickHelpBtnCallBack = void 0, this.XFm = void 0, this.YFm = void 0, this.zFm =
            void 0, this.OnChildItemClickBtn = () => {
                this.Data && this.OnClickBtnCallBack?.(this.Data)
            }
    }
    async Init(t) {
        await super.CreateByActorAsync(t.GetOwner(), void 0, !0), await this.WZt()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    GetUsingItem(t) {
        return (t.Type ? this.GetItem(0) : t.VersionId ? this.GetItem(1) : this.GetItem(2))
            .GetOwner()
    }
    Update(t, i) {
        this.Data = t, this.XFm?.SetUiActive(!1), this.YFm?.SetUiActive(!1), this.zFm?.SetUiActive(!1), t.Type ?
            (this.XFm?.SetUiActive(!0), this.XFm?.RefreshItem(t.Type)) : t.VersionId ? (this.YFm?.SetUiActive(!
                0), this.YFm?.RefreshItem(t.VersionId, t.IsShowItem)) : t.SubPackageId && (this.zFm
                ?.SetUiActive(!0), this.zFm?.RefreshItem(t.SubPackageId))
    }
    async WZt() {
        this.XFm = new SubPackageDownLoadTitleItem, this.AddChild(this.XFm), this.YFm =
            new SubPackageDownLoadVersionItem, this.AddChild(this.YFm), this.zFm =
            new SubPackageDownLoadSubPackageItem, this.AddChild(this.zFm), await Promise.all([this.XFm
                .CreateByActorAsync(this.GetItem(0)
                    .GetOwner()), this.YFm.CreateByActorAsync(this.GetItem(1)
                    .GetOwner()), this.zFm.CreateByActorAsync(this.GetItem(2)
                    .GetOwner())
            ]), this.YFm.OnClickCallBack = this.OnClickCallBack, this.YFm.OnClickHelpBtnCallBack = this
            .OnClickHelpBtnCallBack, this.YFm.OnClickBtn = this.OnChildItemClickBtn, this.zFm.OnClickBtn = this
            .OnChildItemClickBtn
    }
    RefreshDownLoadState() {
        this.YFm?.RefreshDownLoadStateByTime(), this.zFm?.RefreshDownLoadStateByTime()
    }
    ClearItem() {
        this.Destroy()
    }
    GetData() {
        return this.Data
    }
    GetInteractItem() {
        return this.Data?.VersionId ? this.YFm.GetToggleItem() : this.zFm.GetBtnItem()
    }
}
exports.SubPackageDownLoadItem = SubPackageDownLoadItem;
class SubPackageDownLoadTitleItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    RefreshItem(t) {
        1 === t && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "SubPackageDownLoadTitle_Must"), 2 ===
            t && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "SubPackageDownLoadTitle_Optional"), 3 ===
            t && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "SubPackageDownLoadTitle_Expand")
    }
}
class SubPackageDownLoadVersionItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickBtn = void 0, this.OnClickCallBack = void 0, this
            .OnClickHelpBtnCallBack = void 0, this.Type = 1, this.JFm = 0, this.ZFm = !1, this.eNm = [], this
            .ac = 4, this.SPe = void 0, this.pcr = () => {
                this.OnClickHelpBtnCallBack?.(this.JFm, this.GetButton(2)
                    .RootUIComp)
            }, this.tNm = () => {
                this.OnClickBtn?.();
                for (const t of this.eNm)
                    if (2 === ModelManager_1.ModelManager.SubPackageDownLoadModel
                        .GetSubPackageDownLoadItemStateById(t)) {
                        ControllerHolder_1.ControllerHolder.SubPackageController.RestartSubPackageDownLoading(t,
                            this.WF1);
                        break
                    }
            }, this.iNm = () => {
                this.OnClickBtn?.(), ModelManager_1.ModelManager.SubPackageDownLoadModel
                    .IsKeyPackageDownLoading() && 1 !== this.Type && ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("SubPackageDownLoad_Des_WaitKeyItemDownLoad"),
                    ControllerHolder_1.ControllerHolder.SubPackageController.PushSubPackageDownLoading(this.eNm,
                        () => {
                            1 === this.GetExtendToggle(17)
                                .ToggleState || this.ZFm ? this.WF1() : this.OnClickCallBack?.(this.JFm, !0)
                        })
            }, this.rNm = () => {
                this.OnClickBtn?.();
                for (const t of this.eNm) 1 === ModelManager_1.ModelManager.SubPackageDownLoadModel
                    .GetSubPackageDownLoadItemStateById(t) && ControllerHolder_1.ControllerHolder
                    .SubPackageController.StopSubPackageDownLoading(t, this.WF1)
            }, this.uHe = () => {
                this.OnClickBtn?.(), ControllerHolder_1.ControllerHolder.SubPackageController
                    .CancelSubPackageDownLoadingList(this.eNm), this.WF1()
            }, this.oNm = () => {
                this.OnClickBtn?.(), ControllerHolder_1.ControllerHolder.SubPackageController
                    .PrioritySubPackageDownLoading(this.eNm, this.WF1)
            }, this.kqe = t => {
                this.ZFm || this.OnClickCallBack?.(this.JFm, 1 === t)
            }, this.WF1 = () => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshSubPackDownLoadState)
            }, this.nNm = () => {
                this.RefreshState(), this.RefreshTipsText()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UISprite],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIButtonComponent],
            [10, UE.UIButtonComponent],
            [11, UE.UIButtonComponent],
            [12, UE.UIButtonComponent],
            [13, UE.UIButtonComponent],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIExtendToggle],
            [18, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.pcr],
            [9, this.tNm],
            [10, this.iNm],
            [11, this.rNm],
            [17, this.kqe],
            [12, this.uHe],
            [13, this.oNm]
        ]
    }
    OnStart() {
        this.GetText(4)
            .SetUIActive(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnRefreshSubPackDownLoadState, this.nNm), this.SPe = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshSubPackDownLoadState, this.nNm), this
            .SPe && (this.SPe.Clear(), this.SPe = void 0)
    }
    RefreshItem(t, i) {
        this.JFm = t, this.eNm = [];
        t = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadVersionByVersion(this.JFm);
        if (t) {
            for (const e of ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageListByVersion(
                    this.JFm) ?? []) this.eNm.push(e.Id);
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Title), this.SetTextureByPath(t.Pic, this
                    .GetTexture(0)), this.GetItem(7)
                .SetUIActive(t.IsRecommend), this.Type = t.Type, this.ZFm = !ModelManager_1.ModelManager
                .SubPackageDownLoadModel.GetVersionShowArrowByType(this.Type), this.GetItem(6)
                .SetUIActive(!this.ZFm), this.GetExtendToggle(17)
                .SetToggleState(i ? 1 : 0), this.RefreshState(), this.RefreshTipsText()
        }
    }
    RefreshState() {
        this.ac = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageDownLoadVersionStateById(this
                .JFm), this.GetButton(9)
            .RootUIComp.SetUIActive(2 === this.ac), this.GetButton(10)
            .RootUIComp.SetUIActive(4 === this.ac), this.GetButton(11)
            .RootUIComp.SetUIActive(1 === this.ac), this.GetItem(14)
            .SetUIActive(3 === this.ac && !ModelManager_1.ModelManager.SubPackageDownLoadModel
                .IsKeyPackageDownLoadingFinish()), this.GetItem(15)
            .SetUIActive(5 === this.ac), this.GetButton(12)
            .RootUIComp.SetUIActive((1 === this.ac || 3 === this.ac || 2 === this.ac) && 1 !== this.Type), this
            .GetButton(13)
            .RootUIComp.SetUIActive(3 === this.ac && ModelManager_1.ModelManager.SubPackageDownLoadModel
                .IsKeyPackageDownLoadingFinish() && 1 !== this.Type)
    }
    RefreshTipsText() {
        var t = this.GetText(8);
        1 === this.ac ? (t.SetUIActive(!0), t.SetText(ModelManager_1.ModelManager.SubPackageDownLoadModel
            .ByteConverter(ModelManager_1.ModelManager.SubPackageDownLoadModel
                .GetSubPackageDownLoadSpeed()) + "/s")) : 2 === this.ac ? (t.SetUIActive(!0), LguiUtil_1
            .LguiUtil.SetLocalTextNew(t, "Text_Pausing_Text")) : t.SetUIActive(!1);
        let i = BigInt(0),
            e = BigInt(0);
        for (const r of this.eNm) {
            var s, h = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageSpace(r);
            h && (s = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageDownLoadItemStateById(r),
                i += 5 !== s ? ModelManager_1.ModelManager.SubPackageDownLoadModel
                .GetSubPackageHaveDownLoadSpace(r) : h, e += h)
        }
        if (this.GetText(3)
            .SetUIActive(0 < e), i <= 0) this.GetText(3)
            .SetText(ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(i) + "/" + ModelManager_1
                .ModelManager.SubPackageDownLoadModel.ByteConverter(e));
        else if (5 === this.ac || 4 === this.ac) LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3),
            "ResDownLoadVersion_FinishTips", ModelManager_1.ModelManager.SubPackageDownLoadModel
            .ByteConverter(i) + "/" + ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(e));
        else {
            let t = BigInt(0),
                i = BigInt(0);
            for (const l of this.eNm) {
                var o, a = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageSpace(l);
                a && 5 !== (o = ModelManager_1.ModelManager.SubPackageDownLoadModel
                    .GetSubPackageDownLoadItemStateById(l)) && 4 !== o && (t += ModelManager_1.ModelManager
                    .SubPackageDownLoadModel.GetSubPackageHaveDownLoadSpace(l), i += a)
            }
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "ResDownLoadVersion_DownLoadingTips",
                ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(t) + "/" + ModelManager_1
                .ModelManager.SubPackageDownLoadModel.ByteConverter(i), ModelManager_1.ModelManager
                .SubPackageDownLoadModel.ByteConverter(e))
        }
        var n, t = this.GetItem(18)
            .IsUIActiveSelf();
        5 !== this.ac && 4 !== this.ac && e ? (this.GetItem(18)
            .SetUIActive(0 < i), n = Number(i) / Number(e), this.GetSprite(5)
            .SetFillAmount(n), !t && 0 < i && this.SPe?.PlayLevelSequenceByName("Load")) : (this.GetItem(18)
            .SetUIActive(!1), this.GetSprite(5)
            .SetFillAmount(0))
    }
    RefreshDownLoadStateByTime() {
        1 === this.ac && this.RefreshTipsText()
    }
    GetToggleItem() {
        return this.GetExtendToggle(17)
            .RootUIComp
    }
}
class SubPackageDownLoadSubPackageItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickBtn = void 0, this.sNm = 0, this.ac = 4, this.tNm = () => {
            this.OnClickBtn?.(), ControllerHolder_1.ControllerHolder.SubPackageController
                .RestartSubPackageDownLoading(this.sNm, this.WF1)
        }, this.aNm = () => {
            this.OnClickBtn?.(), ModelManager_1.ModelManager.SubPackageDownLoadModel
                .IsKeyPackageDownLoading() && ControllerHolder_1.ControllerHolder.ScrollingTipsController
                .ShowTipsByTextId("SubPackageDownLoad_Des_WaitKeyItemDownLoad"), ControllerHolder_1
                .ControllerHolder.SubPackageController.PushSubPackageDownLoading([this.sNm], this.WF1)
        }, this.rNm = () => {
            this.OnClickBtn?.(), ControllerHolder_1.ControllerHolder.SubPackageController
                .StopSubPackageDownLoading(this.sNm, this.WF1)
        }, this.uHe = () => {
            this.OnClickBtn?.(), ControllerHolder_1.ControllerHolder.SubPackageController
                .CancelSubPackageDownLoading(this.sNm), this.WF1()
        }, this.oNm = () => {
            this.OnClickBtn?.(), ControllerHolder_1.ControllerHolder.SubPackageController
                .PrioritySubPackageDownLoading([this.sNm], this.WF1)
        }, this.WF1 = () => {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshSubPackDownLoadState)
        }, this.hNm = () => {
            this.sNm && (this.RefreshState(), this.Qbe())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.tNm],
            [3, this.aNm],
            [4, this.rNm],
            [5, this.uHe],
            [6, this.oNm]
        ]
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshSubPackDownLoadState, this.hNm)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshSubPackDownLoadState, this.hNm)
    }
    RefreshItem(t) {
        this.sNm = t;
        t = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(this.sNm);
        t && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.Title), this.RefreshState(), this.Qbe())
    }
    RefreshState() {
        this.ac = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageDownLoadItemStateById(this
                .sNm), this.GetButton(2)
            .RootUIComp.SetUIActive(2 === this.ac), this.GetButton(3)
            .RootUIComp.SetUIActive(4 === this.ac), this.GetButton(4)
            .RootUIComp.SetUIActive(1 === this.ac), this.GetButton(5)
            .RootUIComp.SetUIActive(1 === this.ac || 3 === this.ac || 2 === this.ac), this.GetButton(6)
            .RootUIComp.SetUIActive(3 === this.ac && ModelManager_1.ModelManager.SubPackageDownLoadModel
                .IsKeyPackageDownLoadingFinish()), this.GetItem(7)
            .SetUIActive(3 === this.ac && !ModelManager_1.ModelManager.SubPackageDownLoadModel
                .IsKeyPackageDownLoadingFinish());
        var t = 5 === this.ac,
            i = (this.GetItem(8)
                .SetUIActive(t), this.GetItem(9)),
            i = (i.SetChangeColor(t, i.changeColor), this.GetText(0)),
            i = (i.SetChangeColor(t, i.changeColor), this.GetText(1));
        i.SetChangeColor(t, i.changeColor)
    }
    Qbe() {
        var t = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageHaveDownLoadSpace(this.sNm),
            i = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageSpace(this.sNm);
        t <= 0 || 5 === this.ac ? this.GetText(1)
            .SetText(ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(i)) : this.GetText(1)
            .SetText(ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(t) + "/" + ModelManager_1
                .ModelManager.SubPackageDownLoadModel.ByteConverter(i))
    }
    RefreshDownLoadStateByTime() {
        1 === this.ac && this.Qbe()
    }
    GetBtnItem() {
        return this.GetItem(10)
    }
}
//# sourceMappingURL=SubPackageDownLoadItem.js.map
