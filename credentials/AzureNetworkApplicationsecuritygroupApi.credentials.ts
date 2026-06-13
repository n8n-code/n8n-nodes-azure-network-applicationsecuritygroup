import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureNetworkApplicationsecuritygroupApi implements ICredentialType {
        name = 'N8nDevAzureNetworkApplicationsecuritygroupApi';

        displayName = 'Azure Network Applicationsecuritygroup API';

        icon: Icon = { light: 'file:../nodes/AzureNetworkApplicationsecuritygroup/azure-network-applicationsecuritygroup.png', dark: 'file:../nodes/AzureNetworkApplicationsecuritygroup/azure-network-applicationsecuritygroup.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Network Applicationsecuritygroup API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
