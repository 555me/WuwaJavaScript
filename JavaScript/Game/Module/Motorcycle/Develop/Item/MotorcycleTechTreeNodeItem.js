"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeNodeItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    MotorcycleTechTreeLevelItem_1 = require("./MotorcycleTechTreeLevelItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class MotorcycleTechTreeNodeItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Node = void 0, this.GLl = void 0, this.Hea = void 0, this.OnClickToggleBack = void 0, this.j1a = () => new MotorcycleTechTreeLevelItem_1.MotorcycleTechTreeLevelItem, this.acf = () => {
            this.OnClickToggleBack?.(this.Node, this.GetExtendToggle(0))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [4, UE.UIItem],
            [3, UE.UITexture],
            [5, UE.UITexture],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIHorizontalLayout]
        ], this.BtnBindInfo = [
            [0, this.acf]
        ]
    }
    OnStart() {
        this.GLl = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8), this.j1a), this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow() {
        this.Hea.StopSequenceByKey("Start"), this.Hea.PlayLevelSequenceByName("Start")
    }
    RefreshNodeData(e, t = !1) {
        if (e) {
            this.Node = e;
            var r = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfig(e.NodeId),
                i = e.Status,
                s = -1 === i,
                o = 1 === i,
                i = 0 === i,
                h = ModelManager_1.ModelManager.MotorcycleDevelopModel.IsPreNodeActivated(e),
                s = s || !h,
                a = this.GetItem(1),
                c = this.GetSprite(2),
                n = this.GetTexture(3),
                l = this.GetItem(6),
                s = (a.SetUIActive(!1), c.SetUIActive(!1), l.SetUIActive(!1), this.GetItem(4).SetUIActive(s), this.GetItem(7).SetUIActive(s), ModelManager_1.ModelManager.MotorcycleDevelopModel.CanUpgradeNode(e)),
                u = (i ? (a.SetUIActive(!0), c.SetUIActive(!1), l.SetUIActive(h && s)) : o && (i = e.NodeLevel >= r.TechLv.length, a.SetUIActive(!0), c.SetUIActive(!0), n.SetChangeColor(!0, n.changeColor), l.SetUIActive(!i && s)), e.NodeLevel),
                d = [];
            for (let e = 0; e < r.TechLv.length; e++) {
                var M = {
                    TargetLevel: e + 1,
                    CurLevel: u
                };
                d.push(M)
            }
            this.SetTextureByPath(r.Icon, this.GetTexture(3)), this.SetTextureByPath(r.Icon, this.GetTexture(5)), this.GLl.RefreshByData(d), t && (this.Hea.StopSequenceByKey("Start"), this.Hea.PlayLevelSequenceByName("Start"))
        }
    }
    Refresh(e, t, r) {
        this.RefreshNodeData(e)
    }
    RefreshSelfNodeData(e) {
        this.RefreshNodeData(this.Node, e)
    }
    SelectNode() {
        this.acf()
    }
}
exports.MotorcycleTechTreeNodeItem = MotorcycleTechTreeNodeItem;
//# sourceMappingURL=MotorcycleTechTreeNodeItem.js.map