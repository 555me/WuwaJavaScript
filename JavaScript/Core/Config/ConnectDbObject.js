"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ConnectDbObject = void 0;
const UE = require("ue"),
    Log_1 = require("../Common/Log"),
    ConfigStatementLibSync_1 = require("./ConfigStatementLibSync");
class ConnectDbObject {
    constructor() {
        this.YPo = 0
    }
    static A7d() {
        return ConnectDbObject.N9 || (ConnectDbObject.N9 = "" + UE.BlueprintPathsLibrary.ProjectContentDir()),
            ConnectDbObject.N9
    }
    get HandleId() {
        return this.YPo
    }
    D7d(t, e) {
        var n = ConfigStatementLibSync_1.ConfigStatementLibSync.CreateStatement(t, e);
        switch (n) {
            case -1:
                Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "找不到Db连接", ["path", t]);
                break;
            case -2:
                Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "创建语句失败", ["path", t], ["command",
                    e
                ])
        }
        return n
    }
    DisConnectStatement() {
        0 < this.YPo && UE.KuroPrepareStatementLib.CloseConnection(this.YPo)
    }
    ConnectStatement(t) {
        var e;
        "" !== t.Culture ? (e = `${ConnectDbObject.A7d()}Aki/ConfigDB/${t.Culture}/` + t.DbName, this.YPo = this
            .D7d(e, t.Command)) : (e = ConnectDbObject.A7d() + "Aki/ConfigDB/" + t.DbName, this.YPo = this.D7d(
            e, t.Command))
    }
}(exports.ConnectDbObject = ConnectDbObject)
.N9 = void 0;
//# sourceMappingURL=ConnectDbObject.js.map
