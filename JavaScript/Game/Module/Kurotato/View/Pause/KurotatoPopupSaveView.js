"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoPopupSaveView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    ConfirmBoxButton_1 = require("../../../ConfirmBox/New/ConfirmBoxButton"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class KurotatoPopupSaveView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.wOp = new KurotatoSaveArchivePanel, this.bOp = new KurotatoSaveArchivePanel,
            this.POp = !1, this.wbu = void 0, this.Lo = void 0, this.hLt = -1, this.Het = [], this.cn0 = [],
            this.m2e = () => {
                this.hLt = -1, this.CloseMe(this.wbu.GetCloseFunction())
            }, this.QCu = () => {
                var i = CommonParamById_1.configCommonParamById.GetIntConfig("KurotatoSavePopupHelpId") ?? 0;
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(i)
            }, this.GetExtraPopFrameType = i => 3
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIExtendToggle],
            [7, UE.UIButtonComponent],
            [8, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.QCu]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.OpenParam,
            i = (this.wbu = i, this.Lo = ConfigManager_1.ConfigManager.ConfirmBoxConfig.GetConfirmBoxConfig(i
                .ConfigId), i.TextArgs || []);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), this.Lo.Content, ...i), this.cn0.push(this
            .GetButton(7)), this.cn0.push(this.GetButton(8)), await Promise.all([this.wOp
            .CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner()), this.bOp.CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner()), this.GPd()
        ])
    }
    OnStart() {
        this.DOp(), this.xOp()
    }
    OnBeforeShow() {
        this.ChildPopView?.SetBackBtnShowState(this.Lo.NeedClose), this.ChildPopView?.PopItem
            .SetMaskResponsibleState(this.Lo.NeedMaskClose), this.ChildPopView?.PopItem.OverrideBackBtnCallBack(
                this.m2e)
    }
    OnAfterShow() {
        this.wbu.GetAfterShowFunction()
            ?.()
    }
    OnBeforeHide() {
        this.LastHide && this.wbu?.BeforePlayCloseFunction?.()
    }
    OnBeforeDestroy() {
        this.dbt(), this.vqt();
        var i = this.wbu?.FunctionMap.get(this.hLt);
        i && i(), this.wbu?.DestroyFunction?.()
    }
    DOp() {
        var i = ModelManager_1.ModelManager.KurotatoModel.GetRoleSaveInstInfos(),
            t = i[0],
            i = i[1];
        this.POp = void 0 !== i, this.bOp.RefreshSaveInfo(void 0 !== t ? {
            SaveTimestamp: Number(MathUtils_1.MathUtils.LongToBigInt(t.mr0)),
            RoleLevel: t.Ebs,
            WaveNum: t.PEp
        } : void 0, 0), this.wOp.RefreshSaveInfo(void 0 !== i ? {
            SaveTimestamp: Number(MathUtils_1.MathUtils.LongToBigInt(t.mr0)),
            RoleLevel: i.Ebs,
            WaveNum: i.PEp
        } : void 0, 1)
    }
    xOp() {
        this.GetItem(5)
            .SetUIActive(this.POp), this.GetButton(7)
            .RootUIComp.SetUIActive(this.POp)
    }
    Phv() {
        return 1 === this.GetExtendToggle(6)
            .ToggleState
    }
    vqt() {
        -1 === this.hLt && (this.hLt = 0)
    }
    async GPd() {
        var i = this.Lo.ButtonText.length;
        if (!(i <= 0)) {
            var e = [];
            for (let i = 0, t = this.cn0.length; i < t; ++i) {
                var s = this.cn0[i];
                e.push(this.i3e(s.RootUIComp, i, () => {
                    this.hLt = i + 1, this.mn0(i)
                }))
            }
            i = await Promise.all(e);
            this.Het.push(...i)
        }
    }
    async i3e(i, t, e) {
        var s = new ConfirmBoxButton_1.ConfirmBoxButton;
        return await s.CreateByActorAsync(i.GetOwner()), this.Lo.ButtonText.length > t && (s.SetClickFunction(
                e), t + 1 === this.Lo.DelayButtonIndex && 0 < this.Lo.DelayTime ? s.SetTimer(this.Lo.ButtonText[
                    t], this.Lo.DelayTime, this.wbu.CanClickDuringTimer) : (i = this.wbu.GetBtnText(t),
                    StringUtils_1.StringUtils.IsBlank(i) ? s.SetTextById(this.Lo.ButtonText[t]) : s.SetText(i))
                ), this.wbu.InteractionMap.has(t) && (e = this.wbu.InteractionMap.get(t), s.SetBtnCanClick(e)),
            this.Lo.ButtonText.length >= t + 1 && await s.ShowAsync(), s
    }
    dbt() {
        for (let i = 0, t = this.Het.length; i < t; ++i) this.Het[i].Destroy();
        this.Het.length = 0
    }
    mn0(i) {
        1 === i ? this.gn0() : (i = this.wbu?.CanExecuteCloseFunc) && !i(this.hLt) ? (i = this.wbu?.FunctionMap
            .get(this.hLt)) && i() : this.CloseMe(this.wbu.GetCloseFunction())
    }
    gn0() {
        var i;
        this.POp ? this.Phv() ? ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(496))
                .FunctionMap.set(2, () => {
                    ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoRoleRecord()
                        .then(i => {
                            i && this.CloseMe(this.wbu.GetCloseFunction())
                        })
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)) :
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "Kurotato_Character_Save_File_Tips") : ControllerHolder_1.ControllerHolder.KurotatoController
            .RequestKurotatoRoleRecord()
            .then(i => {
                i && this.CloseMe(this.wbu.GetCloseFunction())
            })
    }
}
exports.KurotatoPopupSaveView = KurotatoPopupSaveView;
class KurotatoSaveArchivePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.hZp = 0, this.kOp = () => {
            var i = {
                InstInfos: ModelManager_1.ModelManager.KurotatoModel.GetRoleSaveInstInfos(),
                DefaultIndex: this.hZp
            };
            UiManager_1.UiManager.OpenView("KurotatoTabMainView", i)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [4, this.kOp]
        ]
    }
    SetGoDetailActive(i) {
        this.GetButton(4)
            .RootUIComp.SetUIActive(i)
    }
    RefreshSaveInfo(i, t) {
        this.hZp = t;
        t = void 0 !== i;
        this.GetItem(0)
            .SetUIActive(!t), this.GetItem(1)
            .SetUIActive(t), t && (this.GetText(2)
                .SetText(TimeUtil_1.TimeUtil.DateFormatString(i.SaveTimestamp)), this.GetText(3)
                .SetText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Kurotato_Lv") + i.RoleLevel
                    .toString()))
    }
}
//# sourceMappingURL=KurotatoPopupSaveView.js.map
