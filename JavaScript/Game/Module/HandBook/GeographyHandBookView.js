"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GeographyHandBookView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Time_1 = require("../../../Core/Common/Time"),
    ConfigCommon_1 = require("../../../Core/Config/ConfigCommon"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    CommonTabComponentData_1 = require("../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../Common/TabComponent/CommonTabTitleData"),
    TabComponentWithCaptionItem_1 = require("../Common/TabComponent/TabComponentWithCaptionItem"),
    CommonTabItem_1 = require("../Common/TabComponent/TabItem/CommonTabItem"),
    GenericLayout_1 = require("../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    GeographyHandBookItem_1 = require("./GeographyHandBookItem"),
    HandBookController_1 = require("./HandBookController");
class GeographyHandBookView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.yvt = void 0, this.L6e = void 0, this.ZZt = void 0, this.I6e = 0, this.KO1 =
            0, this.Ivt = void 0, this.RoleRootUiCameraHandleData = void 0, this.GenericLayout = void 0, this
            .pei = [], this.vei = [], this.Refresh = () => {
                this.RefreshVerticalLayout(), this.RefreshCollectText()
            }, this.R6e = (t, e) => {
                return new CommonTabItem_1.CommonTabItem
            }, this.yqe = t => {
                t = this.yvt[t];
                return new CommonTabData_1.CommonTabData(t.Icon, new CommonTabTitleData_1.CommonTabTitleData(t
                    .TypeName))
            }, this.pqe = t => {
                this.L6e = Time_1.Time.Now, this.I6e = t, this.Refresh()
            }, this.CanToggleChange = () => !!Info_1.Info.IsInGamepad() || !this.L6e || Time_1.Time.Now - this
            .L6e >= this.ZZt, this.Mei = () => {
                var t = new GeographyHandBookItem_1.GeographyHandBookItem;
                return this.vei.push(t), t
            }, this.aei = (t, e) => t.Id - e.Id, this.Eei = (t, e) => t.Id - e.Id, this.lyt = () => {
                UiManager_1.UiManager.CloseView("GeographyHandBookView")
            }, this.OnHandBookRead = (t, e) => {
                if (2 === t) {
                    var i = this.GenericLayout.GetLayoutItemList(),
                        o = i.length;
                    for (let t = 0; t < o; t++) {
                        var n = i[t].GetChildItemList(),
                            s = n.length;
                        for (let t = 0; t < s; t++) {
                            var a = n[t];
                            if (a.GetData()
                                .Config.Id === e) return void a.SetNewState(!1)
                        }
                    }
                }
            }, this.OnGeographyPhotoSelect = e => {
                var i = ConfigCommon_1.ConfigCommon.ToList(ConfigManager_1.ConfigManager.HandBookConfig
                        .GetAllGeographyHandBookConfig()),
                    o = (i.sort(this.Eei), i.length);
                let n = void 0;
                for (let t = 0; t < o; t++) {
                    var s = i[t];
                    if (s.Id === e) {
                        n = s;
                        break
                    }
                }
                var t = this.yvt?.findIndex(t => t.Id === n.GeographyTabType);
                this.I6e = t, this.Ivt.SelectToggleByIndex(this.I6e), this.vIf(n)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIText],
            [3, UE.UIScrollViewWithScrollbarComponent]
        ]
    }
    OnStart() {
        this.InitVerticalLayout()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHandBookDataInit, this.Refresh), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnHandBookDataUpdate, this.Refresh), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnHandBookRead, this.OnHandBookRead), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnPhotoSelect, this.OnGeographyPhotoSelect)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHandBookDataInit, this.Refresh),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHandBookDataUpdate, this.Refresh),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHandBookRead, this.OnHandBookRead),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhotoSelect, this
                .OnGeographyPhotoSelect)
    }
    async OnBeforeStartAsync() {
        this.QPn(), this.yIf(), await this.InitCommonTabTitle()
    }
    QPn() {
        this.yvt = ConfigManager_1.ConfigManager.HandBookConfig.GetGeographyTabList()
    }
    yIf() {
        var t = ConfigCommon_1.ConfigCommon.ToList(ConfigManager_1.ConfigManager.HandBookConfig
                .GetGeographyTypeConfigList()),
            t = (t.sort(this.aei), this.pei = t, this.OpenParam);
        if (t && t.SelectedId) {
            const e = ConfigManager_1.ConfigManager.HandBookConfig.GetGeographyHandBookConfig(t.SelectedId);
            e && (this.KO1 = t.SelectedId, this.I6e = this.yvt.findIndex(t => t.Id === e.GeographyTabType))
        }
    }
    OnBeforeShow() {
        if (this.Oqe(), this.Ivt.SelectToggleByIndex(this.I6e), this.KO1 && 0 < this.KO1) {
            const t = ConfigManager_1.ConfigManager.HandBookConfig.GetGeographyHandBookConfig(this.KO1);
            TimerSystem_1.TimerSystem.Next(() => {
                this.vIf(t, !0), this.KO1 = 0
            })
        }
    }
    Oqe() {
        let t = !0;
        for (const i of this.GenericLayout.GetLayoutItemList())
            for (const o of i.GetChildItemList()) {
                var e = o.GetTog();
                t && o.GetIsUnlock() ? (e.SetToggleStateForce(1, !1, !0), t = !1) : e.SetToggleStateForce(0, !1,
                    !0)
            }
    }
    async InitCommonTabTitle() {
        this.ZZt = CommonParamById_1.configCommonParamById.GetIntConfig("panel_interval_time");
        var t = new CommonTabComponentData_1.CommonTabComponentData(this.R6e, this.pqe, this.yqe),
            t = (this.Ivt = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(0), t,
                    this.lyt), this.Ivt.SetCanChange(this.CanToggleChange), this.Ivt.SetHelpButtonShowState(!1),
                this.yvt.length),
            t = this.Ivt.CreateTabItemDataByLength(t);
        await this.Ivt.RefreshTabItemAsync(t)
    }
    InitVerticalLayout() {
        this.GenericLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.Mei)
    }
    RefreshVerticalLayout() {
        var t = [],
            e = this.yvt[this.I6e];
        for (const o of this.pei) {
            var i = ConfigManager_1.ConfigManager.HandBookConfig.GetGeographyHandBookConfigByTabTypeAndType(e
                .Id, o.Id);
            !i || i.length <= 0 || (i = {
                TabType: this.yvt[this.I6e],
                Type: o,
                HandBookList: ConfigCommon_1.ConfigCommon.ToList(i)
            }, t.push(i))
        }
        this.vei = [], this.GenericLayout.RefreshByData(t, () => {
            var t = this.GenericLayout.GetItemByIndex(0);
            t && this.GetScrollViewWithScrollbar(3)
                .ScrollTo(t), this.Oqe()
        })
    }
    RefreshCollectText() {
        var t = HandBookController_1.HandBookController.GetCollectProgress(2);
        LguiUtil_1.LguiUtil.SetLocalText(this.GetText(2), "RoleExp", t[0], t[1])
    }
    vIf(e, i = !1) {
        var o = this.GetScrollViewWithScrollbar(3),
            n = this.GenericLayout.GetLayoutItemList(),
            s = n.length;
        for (let t = 0; t < s; t++) {
            var a = n[t].GetChildItemList(),
                r = a.length;
            for (let t = 0; t < r; t++) {
                var h = a[t],
                    m = h.GetData()
                    .Config;
                m.Id === e.Id && m.Type === e.Type ? (h.SetToggleState(1), o.ScrollTo(h.GetRootItem()), i && h
                    .ToggleClick()) : h.SetToggleState(0)
            }
        }
    }
    OnBeforeDestroy() {
        this.RoleRootUiCameraHandleData = void 0, this.GenericLayout && (this.GenericLayout.ClearChildren(),
            this.GenericLayout = void 0), this.pei = [], this.vei = []
    }
}
exports.GeographyHandBookView = GeographyHandBookView;
//# sourceMappingURL=GeographyHandBookView.js.map
