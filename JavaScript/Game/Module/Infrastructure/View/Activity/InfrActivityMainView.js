"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrActivityMainView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivitySubViewBase_1 = require("../../../Activity/View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../../Activity/View/SubView/ActivitySubViewGeneralInfo"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    InfrastructureController_1 = require("../../InfrastructureController"),
    InfrastructureDefine_1 = require("../../InfrastructureDefine"),
    InfrActivityProgressItem_1 = require("./InfrActivityProgressItem");
class InfrActivityMainView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.CommonInfoPanel =
            new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this.Zmu = new ButtonItem_1.ButtonItem,
            this.fs1 = new ButtonItem_1.ButtonItem, this.ZGl = void 0, this.tWt = () => {
                InfrastructureController_1.InfrastructureController.OpenInfrastructureMainView()
            }, this.A5m = () => {
                UiManager_1.UiManager.OpenView("InfrastructureShopMainView", {
                    OpenSource: 0
                })
            }, this.D5m = () => {
                UiManager_1.UiManager.OpenView("InfrLimitTaskMainView", {
                    OpenSource: 0
                })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [2, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UIHorizontalLayout],
            [6, UE.UIItem],
            [7, UE.UIArtText],
            [8, UE.UIArtText],
            [9, UE.UIText],
            [10, UE.UIText],
            [11, UE.UITexture]
        ], this.BtnBindInfo = [
            [2, this.A5m],
            [1, this.D5m]
        ]
    }
    async OnBeforeStartAsync() {
        this.CommonInfoPanel.SetData(this.ActivityBaseData), this.ZGl = new GenericLayout_1.GenericLayout(this
                .GetHorizontalLayout(5), () => new InfrActivityProgressItem_1.InfrActivityProgressItem),
            await Promise.all([this.CommonInfoPanel.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.oQm(), this.nQm()])
    }
    async oQm() {
        await this.fs1.CreateThenShowByActorAsync(this.GetButton(2)
            .GetOwner()), this.fs1.SetFunction(this.D5m)
    }
    async nQm() {
        await this.Zmu.CreateThenShowByActorAsync(this.GetButton(1)
            .GetOwner()), this.Zmu.SetFunction(this.A5m)
    }
    OnStart() {
        this._Qm(), this.IZm(), this.Nqe(), this.G_l(), this.J1g()
    }
    OnRefreshView() {
        this._Qm(), this.IZm(), this.Nqe(), this.G_l(), this.J1g()
    }
    IZm() {
        var t, e;
        ModelManager_1.ModelManager.FunctionModel.IsOpen(10131) ? (this.fs1.SetFunction(this.D5m), this.fs1
            .BindRedDot("InfrLimitedTask"), e = (t = ModelManager_1.ModelManager.InfrastructureModel
                .GetActivityData()
                ?.GetActivityTaskDataList() ?? [])
            .filter(t => t.Status === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken)
            .length, this.fs1.SetText(e + "/" + t.length)) : this.fs1.SetUiActive(!1)
    }
    _Qm() {
        var t, e;
        ModelManager_1.ModelManager.FunctionModel.IsOpen(10131) ? (e = (t = ModelManager_1.ModelManager
                .InfrastructureModel)
            .GetAllShopCurrencyNum(), this.Zmu.SetText(t.MoneyHistorySpent + "/" + e), this.Zmu.BindRedDot(
                "InfrShop")) : this.Zmu.SetUiActive(!1)
    }
    Nqe() {
        var e = ConfigManager_1.ConfigManager.InfrastructureConfig,
            i = ModelManager_1.ModelManager.InfrastructureModel.FireLevel,
            r = ModelManager_1.ModelManager.InfrastructureModel.FireExp,
            s = e.GetAllLevelConfigs()
            .reduce((t, e) => t.Level > e.Level ? t : e)
            .Level,
            n = [];
        for (let t = 1; t < s; t++) t === s - 1 && i === s ? n.push([!0, !0]) : n.push([r >= e
            .GetLevelConfigById(t)
            .Exp, !1
        ]);
        this.ZGl.RefreshByData(n);
        let t = 0;
        i === s ? t = 1 : (t = (i - 1) / (s - 1) + (r - e.GetLevelConfigById(i)
                    .Exp) / (e.GetLevelConfigById(i + 1)
                    .Exp - e.GetLevelConfigById(i)
                    .Exp), this.GetSprite(4)
                .SetFillAmount(t)), this.GetSprite(4)
            .SetFillAmount(t), this.GetArtText(7)
            .SetText((100 * t)
                .toFixed(0)), this.GetArtText(8)
            .SetText((100 * t)
                .toFixed(0))
    }
    G_l() {
        this.CommonInfoPanel.SetBtnText("LongShanStage_Join01"), this.CommonInfoPanel.SetClickFunc(this.tWt),
            this.CommonInfoPanel.SetFunctionRedDotVisible(this.ActivityBaseData.CheckRedDot());
        var t = this.CommonInfoPanel.GetFunctional(),
            e = {
                UnlockBtnTextId: "LongShanStage_Join01",
                UnlockBtnFunction: this.tWt
            };
        t.RefreshGeneralPerformance(e)
    }
    J1g() {
        1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? this.SetTextureByPath(
            InfrastructureDefine_1.INFR_ACTIVITY_MALE_TEXTURE, this.GetTexture(11)) : this.SetTextureByPath(
            InfrastructureDefine_1.INFR_ACTIVITY_FEMALE_TEXTURE, this.GetTexture(11))
    }
}
exports.InfrActivityMainView = InfrActivityMainView;
//# sourceMappingURL=InfrActivityMainView.js.map
