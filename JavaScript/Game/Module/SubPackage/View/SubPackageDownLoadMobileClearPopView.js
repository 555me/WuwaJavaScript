"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SubPackageDownLoadMobileClearPopView = void 0;
const UE = require("ue");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
ReconnectDefine_1 = require("../../ReConnect/ReconnectDefine");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
SubPackageController_1 = require("../SubPackageController");
SubPackageDefine_1 = require("../SubPackageDefine");
SubPackageDownLoadVersionTipsView_1 = require("./SubPackageDownLoadVersionTipsView");
mbBytes = BigInt(1048576);
class SubPackageDownLoadMobileClearPopView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.glp = void 0;
        this.flp = new Set;
        this.Clp = !1;
        this._Nm = void 0;
        this.plp = 0;
        this.vlp = () =>
        {

            var e = new SubPackageDownLoadMobileClearItem;
            return e.OnClickToggleCallBack = this.ylp;
            e.OnClickHelpBtnCallBack = this.pcr, e
        };
        this.Slp = e =>
        {

            1 === e ? LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.SubDownLoadClearOnLogin, !0) : 0 === e && LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.SubDownLoadClearOnLogin, !1)
        };
        this.L3e = () =>
        {

            var e;
            0 < this.flp.size ? ModelManager_1.ModelManager.GameModeModel.IsMulti ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ConnectBanCleanResource") : ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(488)).IsEscViewTriggerCallBack = !1, e.FunctionMap.set(2, () =>
            {

                ControllerHolder_1.ControllerHolder.SubPackageController.ClearSubPackage([...this.flp]; this.Clp), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ClearBlockFinishTips"), ControllerHolder_1.ControllerHolder.ReConnectController.Logout(ReconnectDefine_1.ELogoutReason.ClearBlockReLogin);
                this.CloseMe(), UiManager_1.UiManager.IsViewShow("SubPackageDownLoadFreeSpaceTipsView") && UiManager_1.UiManager.CloseView("SubPackageDownLoadFreeSpaceTipsView"), UiManager_1.UiManager.IsViewShow("SubPackageDownLoadView") && UiManager_1.UiManager.CloseView("SubPackageDownLoadView")
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowNetWorkConfirmBoxView(e)) : (ControllerHolder_1.ControllerHolder.SubPackageController.ClearSubPackage([...this.flp]; this.Clp), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ClearBlockFinishTips"); this.CloseMe())
        };
        this.ylp = (e, i, t) =>
        {

            1 === t ? e ? this.flp.add(e) : i && (this.Clp = !0) : e ? this.flp.delete(e) : i && (this.Clp = !1);
            this.ZGe()
        };
        this.pcr = (e, i) =>
        {

            this._Nm?.RefreshItemByClearType(e, i.D_K2_GetComponentLocation());
            this._Nm?.SetUiActive(!0)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIExtendToggle], [2, UE.UIScrollViewWithScrollbarComponent], [5, UE.UIText]];
        this.BtnBindInfo = [[0;
this.L3e], [1;
this.Slp]]
    }
    async OnBeforeStartAsync()
    {

        this._Nm = new SubPackageDownLoadVersionTipsView_1.SubPackageDownLoadVersionTipsView, await this._Nm.CreateByResourceIdAsync("UiItem_TipsInfo1"; this.RootItem)
    }
    OnStart()
    {

        this.glp = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2); this.vlp);
        this.glp.RefreshByData(this.Mlp(), () =>
        {

            this.ZGe()
        });
        var e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.SubDownLoadClearOnLogin);
        this.GetExtendToggle(1).SetToggleState(e ? 1 : 0);
        SubPackageController_1.SubPackageController.MobileResCleanUpTraceId = Math.floor(1e6 * Math.random()), SubPackageController_1.SubPackageController.ReportInitialMobileResCleanUpViewLogEvent(this.plp / Number(mbBytes), 3)
    }
    Mlp()
    {

        var e = [];
        i = {

            TitleId: 3
        };
        i = (i.HaveVideoCanClear = this.ZOp(), e.push(i),
        {

            TitleId: 2
        });
        return i.SceneIdList = this.eFp(), e.push(i), e
    }
    eFp()
    {

        var e = [];
        for (const t of ModelManager_1.ModelManager.SubPackageDownLoadModel.GetCanCleanSceneIdList())
        {

            var i = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageHaveDownLoadSpace(t);
            i && (e.push(t); this.plp += Number(i))
        }
        return e.length <= 0 && e.push(-1), e
    }
    ZOp()
    {

        var e = Number(ModelManager_1.ModelManager.SubPackageDownLoadModel.GetCanCleanVideoSpace());
        return this.plp += e, 0 < e
    }
    ZGe()
    {

        this.GetButton(0).SetSelfInteractive(0 < this.flp.size || this.Clp);
        let e = this.Clp ? Number(ModelManager_1.ModelManager.SubPackageDownLoadModel.GetCanCleanVideoSpace()) : 0;
        for (const i of this.flp) e += Number(ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageHaveDownLoadSpace(i));
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "SubPackageClearButton", ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(e), ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(this.plp))
    }
}
exports.SubPackageDownLoadMobileClearPopView = SubPackageDownLoadMobileClearPopView;
class SubPackageDownLoadMobileClearItem extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.OnClickHelpBtnCallBack = void 0;
        this.OnClickToggleCallBack = void 0;
        this.tFp = void 0;
        this.gLt = void 0;
        this.Enp = () =>
        {

            var e = new SubPackageDownLoadMobileClearInfoItem;
            return e.OnClickToggleCallBack = this.OnClickToggleCallBack, e
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIVerticalLayout], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        var e = [];
        this.gLt = new SubPackageDownLoadMobileClearTitleItem, e.push(this.gLt.CreateByActorAsync(this.GetItem(0).GetOwner())), await Promise.all(e);
        this.gLt.OnClickHelpBtnCallBack = this.OnClickHelpBtnCallBack;
        this.tFp = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1); this.Enp)
    }
    Refresh(e, i, t)
    {

        this.gLt?.RefreshItem(e.TitleId);
        this.gLt?.SetUiActive(!0);
        var r = [];
        if (3 === e.TitleId)
        {

            var a = {

                Type: e.TitleId,
                HaveVideoCanClear: e.HaveVideoCanClear
            };
            r.push(a)
        }
        else if (2 === e.TitleId)
            for (const s of e.SceneIdList ?? [])
            {

                var o = {

                    Type: e.TitleId,
                    SceneId: s
                };
                r.push(o)
            }
        this.tFp?.RefreshByData(r)
    }
}
class SubPackageDownLoadMobileClearTitleItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.OnClickHelpBtnCallBack = void 0;
        this.Ilp = 0;
        this.pcr = () =>
        {

            this.OnClickHelpBtnCallBack?.(this.Ilp; this.GetButton(1).RootUIComp)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIButtonComponent]];
        this.BtnBindInfo = [[1;
this.pcr]]
    }
    RefreshItem(e)
    {

        this.Ilp = e, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "SubPackageClearTipsTitle_" + SubPackageDefine_1.clearTypeToTipsNumber[this.Ilp])
    }
}
class SubPackageDownLoadMobileClearInfoItem extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.OnClickToggleCallBack = void 0;
        this.uMr = void 0;
        this.Tlp = !1;
        this.kqe = e =>
        {

            this.OnClickToggleCallBack?.(this.uMr; this.Tlp, e)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIText]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    Refresh(e, i, t)
    {

        3 === e.Type && this.RefreshItemByPlot(e.HaveVideoCanClear ?? !1);
        2 === e.Type && this.RefreshItemByScene(e.SceneId ?? 0)
    }
    RefreshItemByScene(e)
    {

        this.uMr = e;
        this.uMr <= 0 ? (this.GetItem(2).SetUIActive(!0); this.GetExtendToggle(0).RootUIComp.SetUIActive(!1)) : (this.GetItem(2).SetUIActive(!1); this.GetExtendToggle(0).RootUIComp.SetUIActive(!0); e = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(this.uMr), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Title); e = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageHaveDownLoadSpace(this.uMr); this.GetText(3).SetText(ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(e)); this.GetExtendToggle(0)?.SetToggleState(1, !0))
    }
    RefreshItemByPlot(e)
    {

        this.Tlp = !0, e ? (this.GetItem(2).SetUIActive(!1); this.GetExtendToggle(0).RootUIComp.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "SubPackageClearTips_Plot_Item_Info"); e = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetCanCleanVideoSpace(); this.GetText(3).SetText(ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(e)); this.GetExtendToggle(0)?.SetToggleState(1, !0)) : (this.GetItem(2).SetUIActive(!0); this.GetExtendToggle(0).RootUIComp.SetUIActive(!1))
    }
}
//# sourceMappingURL=SubPackageDownLoadMobileClearPopView.js.map
